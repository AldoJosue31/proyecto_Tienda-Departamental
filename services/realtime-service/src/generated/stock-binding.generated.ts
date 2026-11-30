// @generated MDD v1 | M-05 | models/psm/M-05.json | npm run mdd:generate
// Editar el PIM o la transformación y regenerar.

// EVT-B01, EVT-B02, EVT-B03: bindings de entrega y rechazo.
// EVT-C01: lectura, ACK, deduplicación y orden en Realtime.
// EVT-C02, EVT-C03: proyección autorizada y mezcla del snapshot.
export const STOCK_BINDING = {
  cacheEntries: 5000,
  dlq: "realtime.inventory-stock.v1.dlq",
  dlx: "departamental.events.dlx",
  durable: true,
  exchange: "departamental.events",
  exchangeType: "topic",
  nackRequeue: false,
  noAck: false,
  producer: "inventory-service",
  queue: "realtime.inventory-stock.v1",
  reconnectMs: 1000,
  routingKey: "inventory.stock.changed.v1",
  socketEvent: "stock.updated",
} as const;
