import { describe, expect, it, vi } from "vitest";

import type { DatabaseService } from "../src/database/database.service";
import type { LogisticsOutboxService } from "../src/events/outbox.service";
import { allowedOperationalTransition, ShipmentsService } from "../src/shipments/shipments.service";
import type { ShipmentActor, ShipmentStatus } from "../src/shipments/shipments.types";

const shipmentId = "10000000-0000-4000-8000-000000000001";
const admin: ShipmentActor = { id: "10000000-0000-4000-8000-000000000002", role: "ADMIN", correlationId: "m01-case" };
const courier: ShipmentActor = { id: "10000000-0000-4000-8000-000000000003", role: "EMPLOYEE", correlationId: "m01-case" };
const other: ShipmentActor = { id: "10000000-0000-4000-8000-000000000004", role: "EMPLOYEE", correlationId: "m01-case" };
const instant = "2026-01-01T12:00:00.000Z";

const row = {
  id: shipmentId, order_id: "order", customer_id: "customer", branch_id: "branch",
  channel: "ONLINE", currency: "MXN", total: "120.00", items: [], status: "PACKING" as ShipmentStatus,
  version: 3, courier_id: courier.id as string | null, delivery_address: "Destino sintético" as string | null,
  packed_at: instant, shipped_at: null as string | null, delivered_at: null as string | null,
  cancelled_at: null, updated_at: instant, created_at: instant,
};

function harness(current: Partial<typeof row> | null = {}, updateLost = false) {
  const shipment = current === null ? undefined : { ...row, ...current };
  const query = vi.fn(async (sql: string, values: unknown[]) => {
    if (sql.startsWith("SELECT * FROM logistics_shipments") && sql.endsWith("FOR UPDATE")) {
      return { rows: shipment ? [shipment] : [] };
    }
    if (sql.startsWith("UPDATE logistics_shipments")) {
      if (!shipment || updateLost) return { rows: [] };
      const [status, packed, shipped, , , delivered] = values;
      return {
        rows: [{
          ...shipment, status, version: shipment.version + 1, packed_at: packed ? instant : shipment.packed_at,
          shipped_at: shipped ? instant : shipment.shipped_at, delivered_at: delivered ? instant : shipment.delivered_at,
        }],
      };
    }
    if (sql.startsWith("INSERT INTO logistics_shipment_transitions")) return { rows: [] };
    throw new Error("Consulta transaccional inesperada");
  });
  const client = { query };
  const details = vi.fn(async () => ({ rows: [] }));
  const enqueue = vi.fn<LogisticsOutboxService["enqueue"]>().mockResolvedValue(undefined);
  const transaction = vi.fn(async (operation: (locked: typeof client) => Promise<unknown>) => operation(client));
  const database = { withTransaction: transaction, query: details } as unknown as DatabaseService;
  const service = new ShipmentsService(database, { enqueue } as unknown as LogisticsOutboxService);
  return { service, transaction, query, enqueue, client, details };
}

type Rejection = [string, Partial<typeof row> | null, ShipmentStatus, ShipmentActor, number, number, string, string];
const stale = "El envío fue actualizado por otra sesión. Actualiza el tablero e inténtalo de nuevo.";
const illegal = "La transición de estado solicitada no está permitida";

describe("M-01 · caracterización independiente de la decisión operativa", () => {
  it("conserva la tabla completa de pares observada en V0", () => {
    const statuses: ShipmentStatus[] = ["PENDING", "PACKING", "SHIPPED", "DELIVERED", "CANCELLED"];
    const expected = new Set(["PENDING/PACKING", "PACKING/SHIPPED", "SHIPPED/DELIVERED"]);
    for (const from of statuses) {
      for (const to of statuses) {
        expect(allowedOperationalTransition(from, to)).toBe(expected.has(`${from}/${to}`));
      }
    }
  });

  it.each([
    ["envío ausente", null, "SHIPPED", admin, 3, 404, "SHIPMENT_NOT_FOUND", "Envío no encontrado"],
    ["propiedad antes de versión", {}, "DELIVERED", other, 2, 403, "SHIPMENT_NOT_ASSIGNED", "Este envío pertenece a otro repartidor."],
    ["versión antes de entrega", { courier_id: null }, "DELIVERED", courier, 2, 409, "SHIPMENT_VERSION_CONFLICT", stale],
    ["entrega sin asignación propia", { status: "SHIPPED", courier_id: null }, "DELIVERED", courier, 3, 403, "SHIPMENT_NOT_ASSIGNED", "Solo el repartidor asignado puede confirmar esta entrega."],
    ["dirección ausente antes de arista", { status: "PENDING", delivery_address: null }, "SHIPPED", admin, 3, 422, "TRACKING_REQUIRED", "Asigna un repartidor y una dirección antes de enviar."],
    ["repartidor ausente", { courier_id: null }, "SHIPPED", admin, 3, 422, "TRACKING_REQUIRED", "Asigna un repartidor y una dirección antes de enviar."],
    ["salto de PENDING", { status: "PENDING" }, "SHIPPED", admin, 3, 409, "INVALID_SHIPMENT_TRANSITION", illegal],
    ["repetición con versión antigua", {}, "PACKING", admin, 2, 409, "SHIPMENT_VERSION_CONFLICT", stale],
    ["repetición con versión actual", {}, "PACKING", admin, 3, 409, "INVALID_SHIPMENT_TRANSITION", illegal],
    ["terminal cancelado", { status: "CANCELLED" }, "PACKING", admin, 3, 409, "INVALID_SHIPMENT_TRANSITION", illegal],
    ["terminal entregado", { status: "DELIVERED" }, "PACKING", admin, 3, 409, "INVALID_SHIPMENT_TRANSITION", illegal],
  ] satisfies Rejection[])("%s conserva HTTP, código, mensaje y ausencia de efectos",
    async (_name, current, status, actor, version, http, code, message) => {
      const { service, query, enqueue, details } = harness(current);
      await expect(service.changeStatus(shipmentId, { status, version }, actor)).rejects.toMatchObject({
        status: http, code, message,
      });
      expect(query).toHaveBeenCalledExactlyOnceWith(expect.stringContaining("FOR UPDATE"), [shipmentId]);
      expect(enqueue).not.toHaveBeenCalled();
      expect(details).not.toHaveBeenCalled();
    },
  );

  it.each([
    ["PENDING", "PACKING", courier, null, [true, false, false], "packedAt"],
    ["PACKING", "SHIPPED", admin, courier.id, [false, true, false], "shippedAt"],
    ["SHIPPED", "DELIVERED", courier, courier.id, [false, false, true], "deliveredAt"],
    ["SHIPPED", "DELIVERED", admin, null, [false, false, true], "deliveredAt"],
  ] satisfies [ShipmentStatus, ShipmentStatus, ShipmentActor, string | null, boolean[], string][])(
    "%s → %s conserva UPDATE, hito, historial y outbox",
    async (from, to, actor, owner, [packed, shipped, delivered], milestone) => {
      const { service, transaction, query, enqueue, client } = harness({
        status: from, courier_id: owner, packed_at: from === "PENDING" ? "" : instant,
      });
      const result = await service.changeStatus(shipmentId, { status: to, version: 3 }, actor);
      expect(result.shipment).toMatchObject({ status: to, version: 4, [milestone]: instant });
      expect(transaction).toHaveBeenCalledTimes(1);
      expect(query.mock.calls).toEqual([
        [expect.stringContaining("FOR UPDATE"), [shipmentId]],
        [expect.stringContaining("WHERE id = $4 AND version = $5"), [to, packed, shipped, shipmentId, 3, delivered]],
        [expect.stringContaining("INSERT INTO logistics_shipment_transitions"), [shipmentId, from, to, actor.id, actor.role, actor.correlationId, "OPERATIONS"]],
      ]);
      expect(enqueue).toHaveBeenCalledExactlyOnceWith(client, {
        eventType: "shipment.status.changed.v1",
        correlationId: actor.correlationId,
        data: expect.objectContaining({ shipmentId, previousStatus: from, status: to, version: 4 }),
      });
    },
  );

  it("mantiene el 409 independiente del UPDATE condicional", async () => {
    const { service, query, enqueue } = harness({}, true);
    await expect(service.changeStatus(shipmentId, { status: "SHIPPED", version: 3 }, admin)).rejects.toMatchObject({
      status: 409, code: "SHIPMENT_VERSION_CONFLICT", message: stale,
    });
    expect(query.mock.calls).toHaveLength(2);
    expect(enqueue).not.toHaveBeenCalled();
  });
});
