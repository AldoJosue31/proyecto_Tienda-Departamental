import { describe, expect, it, vi } from "vitest";

import type { DatabaseService } from "../src/database/database.service";
import type { LogisticsOutboxService } from "../src/events/outbox.service";
import { ShipmentsService } from "../src/shipments/shipments.service";

const shipmentId = "a1000000-0000-4000-8000-000000000001";
const courierId = "a1000000-0000-4000-8000-000000000002";
const customerId = "a1000000-0000-4000-8000-000000000003";
const instant = "2026-01-01T12:00:00.000Z";
const item = { productId: "product", variantId: "variant", productName: "Prenda", sku: "QA", variantLabel: "S", quantity: 1, lineTotal: 137 };
const shipment = {
  id: shipmentId, order_id: "order", customer_id: customerId, branch_id: "branch", channel: null,
  currency: "MXN", total: "137.00", items: [null, item, { ...item, quantity: "1" }], status: "SHIPPED",
  version: 4, courier_id: courierId, delivery_address: "Destino sintético", packed_at: new Date(instant),
  shipped_at: instant, delivered_at: null, cancelled_at: null, created_at: instant, updated_at: instant,
};
const publicShipment = {
  id: shipmentId, orderId: "order", customerId, branchId: "branch", channel: null, currency: "MXN",
  total: 137, items: [item], status: "SHIPPED", version: 4, courierId, packedAt: instant, shippedAt: instant,
  deliveredAt: null, cancelledAt: null, createdAt: instant, updatedAt: instant,
};
const transition = {
  id: "transition", from_status: "PACKING", to_status: "SHIPPED", actor_id: courierId, actor_role: "EMPLOYEE",
  source: "OPERATIONS", created_at: new Date(instant),
};
const publicTransition = {
  id: "transition", fromStatus: "PACKING", toStatus: "SHIPPED", actorId: courierId, actorRole: "EMPLOYEE",
  source: "OPERATIONS", createdAt: instant,
};
const courier = {
  id: courierId, display_name: "Repartidor QA", last_latitude: 0, last_longitude: "-99.13",
  last_location_at: new Date(instant), last_location_source: null,
};
const admin = { id: courierId, role: "ADMIN", correlationId: null } as const;

function harness() {
  const query = vi.fn();
  const enqueue = vi.fn<LogisticsOutboxService["enqueue"]>().mockResolvedValue(undefined);
  const client = { query };
  const database = {
    query,
    withTransaction: async (work: (connection: typeof client) => Promise<unknown>) => work(client),
  } as unknown as DatabaseService;
  return { query, enqueue, client, service: new ShipmentsService(database, { enqueue } as unknown as LogisticsOutboxService) };
}

describe("F11 · caracterización de respuestas de Logistics", () => {
  it("serializa la misma fila heredada en lista, asignados y detalle sin exponer actores de historial a CUSTOMER", async () => {
    const { service, query } = harness();
    query.mockResolvedValueOnce({ rows: [shipment] }).mockResolvedValueOnce({ rows: [shipment] })
      .mockResolvedValueOnce({ rows: [shipment] }).mockResolvedValueOnce({ rows: [transition] });
    const customer = { id: customerId, role: "CUSTOMER", correlationId: null } as const;
    expect(await service.list(customer)).toStrictEqual({ shipments: [publicShipment], refreshedAt: expect.any(String) });
    expect(await service.assigned(admin)).toStrictEqual({
      shipments: [{ ...publicShipment, deliveryAddress: shipment.delivery_address }], refreshedAt: expect.any(String),
    });
    expect(await service.detail(shipmentId, customer)).toStrictEqual({
      shipment: publicShipment, transitions: [{ ...publicTransition, actorId: null, actorRole: null }],
    });
    expect(query).toHaveBeenCalledTimes(4);
  });

  it("conserva coordenada cero, decimal pg, ISO, origen heredado y frescura en detalle operativo", async () => {
    const { service, query } = harness();
    query.mockResolvedValueOnce({ rows: [shipment] }).mockResolvedValueOnce({ rows: [transition] })
      .mockResolvedValueOnce({ rows: [courier] });
    const now = vi.spyOn(Date, "now").mockReturnValue(Date.parse(instant) + 5 * 60 * 1_000);
    try {
      expect(await service.detail(shipmentId, admin)).toStrictEqual({
        shipment: publicShipment, transitions: [publicTransition], tracking: {
          courier: { id: courierId, name: courier.display_name },
          location: { latitude: 0, longitude: -99.13, recordedAt: instant, source: "MANUAL" },
          locationFreshness: "RECENT", deliveryAddress: shipment.delivery_address,
        },
      });
    } finally {
      now.mockRestore();
    }
  });

  it.each(["last_latitude", "last_longitude", "last_location_at"] as const)(
    "distingue tracking sin señal de los errores de lectura y escritura cuando falta %s",
    async (field) => {
      const { service, query, enqueue } = harness();
      const incomplete = { ...courier, [field]: null };
      query.mockResolvedValueOnce({ rows: [shipment] }).mockResolvedValueOnce({ rows: [] })
        .mockResolvedValueOnce({ rows: [incomplete] });
      expect((await service.detail(shipmentId, admin)).tracking).toStrictEqual({
        courier: { id: courierId, name: courier.display_name }, location: null,
        locationFreshness: "UNAVAILABLE", deliveryAddress: shipment.delivery_address,
      });
      query.mockResolvedValueOnce({ rows: [incomplete] });
      await expect(service.courierLocation(courierId)).rejects.toMatchObject({
        status: 404, code: "COURIER_LOCATION_NOT_FOUND", message: "Ubicación de repartidor no disponible",
      });
      query.mockResolvedValueOnce({ rows: [shipment] }).mockResolvedValueOnce({ rows: [incomplete] });
      await expect(service.recordCourierLocation(courierId, { shipmentId, latitude: 0, longitude: -99.13, recordedAt: instant }, null, admin))
        .rejects.toMatchObject({ status: 404, code: "COURIER_NOT_FOUND", message: "Repartidor no encontrado" });
      expect(enqueue).not.toHaveBeenCalled();
    },
  );

  it("devuelve la misma ubicación con o sin actualización y encola solo cuando gana el UPDATE", async () => {
    const { service, query, enqueue, client } = harness();
    const updated = { ...courier, last_location_source: "DEMO" };
    const location = { latitude: 0, longitude: -99.13, recordedAt: instant, source: "DEMO" };
    const input = { shipmentId, latitude: 0, longitude: -99.13, recordedAt: instant, source: "DEMO" };
    query.mockResolvedValueOnce({ rows: [shipment] }).mockResolvedValueOnce({ rows: [updated] })
      .mockResolvedValueOnce({ rows: [shipment] }).mockResolvedValueOnce({ rows: [] }).mockResolvedValueOnce({ rows: [updated] });
    expect(await service.recordCourierLocation(courierId, input, "correlation", admin)).toStrictEqual({ courierId, location });
    expect(await service.recordCourierLocation(courierId, input, "correlation", admin)).toStrictEqual({ courierId, location });
    expect(enqueue).toHaveBeenCalledExactlyOnceWith(client, {
      eventType: "shipment.tracking.updated.v1", correlationId: "correlation",
      data: { shipmentId, courierId, location, updatedAt: instant },
    });
    expect(query).toHaveBeenCalledTimes(5);
  });
});
