import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { STOCK_BINDING } from "../services/realtime-service/src/generated/stock-binding.generated";

const webRoot = path.resolve(import.meta.dirname, "..");
const read = (relativePath: string) => readFileSync(path.join(webRoot, relativePath), "utf8");

describe("Realtime e inventario operativo de la fase 7", () => {
  it("mantiene Realtime como microservicio independiente que consume el evento de Inventory", () => {
    const compose = read("compose.yaml");
    const consumer = read("services/realtime-service/src/realtime/inventory-stock.consumer.ts");

    expect(compose).toContain("servicio-tiempo-real:");
    expect(compose).toContain("realtime-internal:");
    expect(STOCK_BINDING.routingKey).toBe("inventory.stock.changed.v1");
    expect(STOCK_BINDING.queue).toBe("realtime.inventory-stock.v1");
    expect(consumer).toContain("bindQueue(STOCK_BINDING.queue, STOCK_BINDING.exchange, STOCK_BINDING.routingKey)");
    expect(consumer).toContain("x-dead-letter-exchange");
    expect(consumer).not.toContain("postgres");
  });

  it("protege Socket.IO por Kong y valida de nuevo la sesión HTTP-only como ADMIN", () => {
    const kong = read("infra/kong/kong.yml.template");
    const gateway = read("services/realtime-service/src/realtime/realtime.gateway.ts");

    expect(kong).toContain("/realtime/socket.io");
    expect(kong).toContain("departamental_access");
    expect(gateway).toContain("departamental_access");
    expect(gateway).toContain('claims.role !== "ADMIN"');
    expect(STOCK_BINDING.socketEvent).toBe("stock.updated");
    expect(gateway).toContain("this.server.emit(STOCK_BINDING.socketEvent, event)");
  });

  it("deriva el dashboard desde el contrato de Inventory vía Gateway y conserva el respaldo", () => {
    const dashboard = read("src/components/inventory-dashboard.tsx");
    const source = read("src/lib/inventory/dashboard.server.ts");
    const route = read("src/app/api/dashboard/inventory/route.ts");

    expect(source).toContain('gatewayJson<unknown>("/inventory"');
    expect(source).not.toContain("postgres-inventory");
    expect(route).toContain('user.role !== "ADMIN"');
    expect(dashboard).toContain('path: "/realtime/socket.io"');
    expect(dashboard).toContain('socket.on("stock.updated"');
    expect(dashboard).toContain("AGOTADO");
    expect(dashboard).toContain("Última sincronización");
  });
});
