import { describe, expect, it } from "vitest";
import { validatePim, validatePsm } from "../../models/metamodels/M-05";
import pim from "../../models/pim/M-05.json";
import psm from "../../models/psm/M-05.json";
import { toPsm } from "../../models/transformations/M-05.m2m";
import { emit, consumerPath, producerPath } from "../../models/transformations/M-05.m2t";
import { INVENTORY_PRODUCER, STOCK_CHANGED_TYPE } from "../../services/inventory-service/src/generated/stock-event.generated";
import { STOCK_BINDING } from "../../services/realtime-service/src/generated/stock-binding.generated";

describe("M-05 · publicación de Inventory y binding Realtime", () => {
  it("valida ambos niveles y preserva las siete trazas del enlace", () => {
    expect(validatePim(pim)).toEqual(pim);
    expect(validatePsm(psm)).toEqual(psm);
    expect(toPsm({ ...pim, components: [...pim.components].reverse() })).toEqual(psm);
    const result = emit(psm);
    expect(Object.keys(result)).toEqual([producerPath, consumerPath]);
    const text = Object.values(result).join("\n");
    for (const id of ["EVT-P01", "EVT-B01", "EVT-B02", "EVT-B03", "EVT-C01", "EVT-C02", "EVT-C03"]) {
      expect(text).toContain(id);
    }
  });

  it.each([
    ["productor no declarado", { ...pim, components: ["Realtime", "Realtime"] }, /\/publication\/1 \[missing_component\]/],
    ["consumidor no declarado", { ...pim, components: ["Inventory", "Inventory"] }, /\/subscription\/1 \[missing_component\]/],
    ["rol invertido", { ...pim, publication: ["EVT-P01", "Realtime", "atomicConfirmedRetry"] }, /\/publication\/1/],
    ["versión fraccionaria", { ...pim, event: { ...pim.event, version: 1.2 } }, /\/event\/version/],
    ["versión cero", { ...pim, event: { ...pim.event, version: 0 } }, /\/event\/version/],
    ["nombre con comodín", { ...pim, subscription: ["EVT-B02", "Realtime", "stock-*"] }, /\/subscription\/2/],
    ["nombre con salto de línea", { ...pim, subscription: ["EVT-B02", "Realtime", "stock\n"] }, /\/subscription\/2/],
    ["DLQ demasiado larga", { ...pim, subscription: ["EVT-B02", "Realtime", "s".repeat(240)] }, /\/subscription\/2 \[amqp_length\]/],
  ])("rechaza PIM con %s", (_case, source, diagnostic) => {
    expect(() => toPsm(source)).toThrow(diagnostic);
  });

  it.each([
    ["campo de lectura incompatible", { ...psm, consume: { ...psm.consume, optional: ["available"] } }, /\/consume\/optional\/0/],
    ["revisión del emisor nullable", { ...psm, data: { ...psm.data, revision: null } }, /\/data\/revision/],
    ["DLX omitido", { ...psm, queues: [{ ...psm.queues[0], dlx: undefined }, psm.queues[1]] }, /\/queues\/0\/dlx/],
    ["DLX de otra cola", { ...psm, queues: [{ ...psm.queues[0], dlx: "invalid.dlx" }, psm.queues[1]] }, /\/queues\/0\/dlx \[exchange_ref\]/],
    ["sufijo ajeno a la versión", { ...psm, version: 2 }, /\/wireType \[version_suffix\]/],
    ["publicador con otra clave", { ...psm, publish: { ...psm.publish, key: "inventory.stock.changed.v2" } }, /\/publish\/key \[routing_key\]/],
    ["lector con otra clave", { ...psm, bindings: [[...psm.bindings[0].slice(0, -1), "inventory.stock.changed.v2"], psm.bindings[1]] }, /\/bindings\/0\/4 \[routing_key\]/],
    ["binding con comodín", { ...psm, bindings: [psm.bindings[0], [...psm.bindings[1].slice(0, -1), "inventory.*"]] }, /\/bindings\/1\/4/],
    ["clave de DLQ distinta", { ...psm, bindings: [psm.bindings[0], [...psm.bindings[1].slice(0, -1), "inventory.stock.changed.v2"]] }, /\/bindings\/1\/4 \[routing_key\]/],
    ["referencia de cola inexistente", { ...psm, bindings: [[...psm.bindings[0].slice(0, 2), "realtime.other.v1", ...psm.bindings[0].slice(3)], psm.bindings[1]] }, /\/bindings\/0\/2 \[queue_ref\]/],
    ["cola duplicada", { ...psm, queues: [psm.queues[0], { ...psm.queues[1], name: psm.queues[0].name }] }, /\/queues\/1\/name \[dlq_name\]/],
  ])("rechaza PSM con %s antes de emitir", (_case, source, diagnostic) => {
    expect(() => emit(source)).toThrow(diagnostic);
  });

  it("propaga la versión al sobre, a ambas claves y a la DLQ", () => {
    const model = toPsm({ ...pim, event: { ...pim.event, version: 24 } });
    expect(model.wireType).toBe("inventory.stock.changed.v24");
    expect(model.publish.key).toBe(model.wireType);
    for (const binding of model.bindings) expect(binding[4]).toBe(model.wireType);
    expect(model.queues[1].name).toBe("realtime.inventory-stock.v24.dlq");
    const result = emit(model);
    expect(result[producerPath]).toContain(model.wireType);
    expect(result[consumerPath]).toContain(model.wireType);
  });

  it("admite exactamente 255 bytes en el nombre derivado más largo", () => {
    const model = toPsm({ ...pim, subscription: ["EVT-B02", "Realtime", "s".repeat(239)] });
    expect(Buffer.byteLength(model.queues[1].name, "utf8")).toBe(255);
  });

  it("mantiene las opciones compactas de plataforma y la misma clave en ambos servicios", () => {
    expect(STOCK_CHANGED_TYPE).toBe(STOCK_BINDING.routingKey);
    expect(INVENTORY_PRODUCER).toBe(STOCK_BINDING.producer);
    expect(STOCK_BINDING).toEqual({
      exchange: "departamental.events", dlx: "departamental.events.dlx", exchangeType: "topic",
      queue: "realtime.inventory-stock.v1", dlq: "realtime.inventory-stock.v1.dlq",
      routingKey: "inventory.stock.changed.v1", durable: true, noAck: false, nackRequeue: false,
      reconnectMs: 1000, cacheEntries: 5000, producer: "inventory-service", socketEvent: "stock.updated",
    });
    expect(psm.consume.optional).toEqual(["revision"]);
    expect(psm.consume.ignore).toEqual(["branchName"]);
  });
});
