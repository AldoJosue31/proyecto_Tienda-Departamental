import { exchanges, validatePim, validatePsm, type Psm } from "../metamodels/M-05";
import { validateTrace } from "../metamodels/common";

export function toPsm(input: unknown): Psm {
  const pim = validatePim(input);
  const { name, version, data } = pim.event;
  const wireType = `${name}.v${version}`;
  const [publicationId] = pim.publication;
  const [deliveryId] = pim.delivery;
  const [subscriptionId, , subscriptionName] = pim.subscription;
  const [rejectionId] = pim.rejection;
  const [processingId, order] = pim.processing;
  const [projectionId, event] = pim.projection;
  const [exchange, dlx] = exchanges;
  const queue = `realtime.${subscriptionName}.v${version}`;
  const dlq = `${queue}.dlq`;

  const psm = validatePsm({
    schema: "psm/1",
    id: pim.id,
    rf: pim.rf,
    version,
    wireType,
    producer: "inventory-service",
    envelope: {
      eventId: "uuid", eventType: "eventLiteral", occurredAt: "iso",
      correlationId: "nullableText", producer: "producerLiteral", data: "payload",
    },
    data,
    publish: { id: publicationId, key: wireType, deliveryMode: 2, confirm: true, retryCapSeconds: 60 },
    exchanges: [[exchange, "topic", true], [dlx, "topic", true]],
    queues: [{ name: queue, durable: true, dlx }, { name: dlq, durable: true, dlx: null }],
    bindings: [
      [deliveryId, subscriptionId, queue, exchange, wireType],
      [deliveryId, rejectionId, dlq, dlx, wireType],
    ],
    consume: {
      id: processingId, noAck: false, nackRequeue: false, retryQueues: 0,
      reconnectMs: 1000, cacheEntries: 5000, optional: ["revision"],
      ignore: ["branchName"], occurredAt: "text", lastUpdatedAt: "dateText", order,
    },
    socket: { id: projectionId, event, audience: ["ADMIN", "EMPLOYEE"] },
    dashboard: pim.view,
  });

  validateTrace(
    [publicationId, deliveryId, subscriptionId, rejectionId, processingId, projectionId, pim.view[0]],
    [psm.publish.id, ...psm.bindings.flatMap(([id, endpoint]) => [id, endpoint]), psm.consume.id, psm.socket.id, psm.dashboard[0]],
  );
  return psm;
}
