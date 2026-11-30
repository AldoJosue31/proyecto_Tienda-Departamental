import { validatePsm, type Psm } from "../metamodels/M-05";
import { compare, generatedHeader } from "../metamodels/common";

export const producerPath = "services/inventory-service/src/generated/stock-event.generated.ts";
export const consumerPath = "services/realtime-service/src/generated/stock-binding.generated.ts";

const fieldTypes = {
  uuid: "string",
  iso: "string",
  text: "string",
  natural: "number",
  nullableNatural: "number | null",
  positive: "number",
} satisfies Record<Psm["data"][keyof Psm["data"]], string>;

export function emit(input: unknown): Record<typeof producerPath | typeof consumerPath, string> {
  const psm = validatePsm(input);
  const fields = (Object.keys(psm.data) as (keyof Psm["data"])[]).sort(compare);
  const producer = [
    ...generatedHeader(psm.id),
    `// ${psm.publish.id}: sobre, confirmación y reintento en el outbox.`,
    `// ${psm.bindings[0][0]}: tipo de evento y clave de publicación.`,
    `export const STOCK_CHANGED_TYPE = ${JSON.stringify(psm.wireType)};`,
    `export const INVENTORY_PRODUCER = ${JSON.stringify(psm.producer)};`,
    "",
    "export type StockChangedData = {",
    ...fields.map((field) => `  ${field}: ${fieldTypes[psm.data[field]]};`),
    "};",
    "",
  ].join("\n");

  const [deliveryId, subscriptionId, queue, exchange, routingKey] = psm.bindings[0];
  const [, rejectionId, dlq, dlx] = psm.bindings[1];
  const descriptor = {
    exchange,
    dlx,
    exchangeType: psm.exchanges[0][1],
    queue,
    dlq,
    routingKey,
    durable: psm.queues[0].durable,
    noAck: psm.consume.noAck,
    nackRequeue: psm.consume.nackRequeue,
    reconnectMs: psm.consume.reconnectMs,
    cacheEntries: psm.consume.cacheEntries,
    producer: psm.producer,
    socketEvent: psm.socket.event,
  };
  const consumer = [
    ...generatedHeader(psm.id),
    `// ${deliveryId}, ${subscriptionId}, ${rejectionId}: bindings de entrega y rechazo.`,
    `// ${psm.consume.id}: lectura, ACK, deduplicación y orden en Realtime.`,
    `// ${psm.socket.id}, ${psm.dashboard[0]}: proyección autorizada y mezcla del snapshot.`,
    "export const STOCK_BINDING = {",
    ...Object.entries(descriptor).sort(([a], [b]) => compare(a, b)).map(([key, value]) => `  ${key}: ${JSON.stringify(value)},`),
    "} as const;",
    "",
  ].join("\n");
  return { [producerPath]: producer, [consumerPath]: consumer };
}
