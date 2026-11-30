import { z } from "zod";
import { duplicates, issue, parseModel } from "./common";

const identity = { id: z.literal("M-05"), rf: z.literal("RF-13") };
export const eventName = "inventory.stock.changed";
export const exchanges = ["departamental.events", "departamental.events.dlx"] as const;
const version = z.int().min(1);
const subscriptionPattern = "[a-z][a-z0-9]*(?:-[a-z0-9]+)*";
const subscriptionName = z.string().regex(new RegExp(`^${subscriptionPattern}(?![\\s\\S])`));
const primaryQueueName = z.string().regex(new RegExp(`^realtime\\.${subscriptionPattern}\\.v[1-9][0-9]*(?![\\s\\S])`));
const data = z.strictObject({
  variantId: z.literal("uuid"),
  branchId: z.literal("uuid"),
  branchName: z.literal("text"),
  onHand: z.literal("natural"),
  reserved: z.literal("natural"),
  available: z.literal("natural"),
  reorderPoint: z.literal("nullableNatural"),
  lastUpdatedAt: z.literal("iso"),
  revision: z.literal("positive"),
});

export const pimSchema = z.strictObject({
  ...identity,
  schema: z.literal("pim/1"),
  components: z.array(z.enum(["Inventory", "Realtime"])).length(2),
  event: z.strictObject({ name: z.literal(eventName), version, envelope: z.literal("stockEnvelope"), data }),
  publication: z.tuple([z.literal("EVT-P01"), z.literal("Inventory"), z.literal("atomicConfirmedRetry")]),
  delivery: z.tuple([z.literal("EVT-B01"), z.literal("persistent")]),
  subscription: z.tuple([z.literal("EVT-B02"), z.literal("Realtime"), subscriptionName]),
  rejection: z.tuple([z.literal("EVT-B03"), z.literal("isolateInvalid")]),
  processing: z.tuple([z.literal("EVT-C01"), z.literal("newerStock"), z.literal("acceptMissingRevision")]),
  projection: z.tuple([z.literal("EVT-C02"), z.literal("stock.updated"), z.literal("activeOperators")]),
  view: z.tuple([z.literal("EVT-C03"), z.literal("snapshotMerge")]),
});

const label = z.string().min(1).refine((name) => !/[\s\u0000*#]/u.test(name), "Nombre AMQP inválido.");
export const psmSchema = z.strictObject({
  ...identity,
  schema: z.literal("psm/1"),
  version,
  wireType: label,
  producer: z.literal("inventory-service"),
  envelope: z.strictObject({
    eventId: z.literal("uuid"),
    eventType: z.literal("eventLiteral"),
    occurredAt: z.literal("iso"),
    correlationId: z.literal("nullableText"),
    producer: z.literal("producerLiteral"),
    data: z.literal("payload"),
  }),
  data,
  publish: z.strictObject({
    id: z.literal("EVT-P01"), key: label, deliveryMode: z.literal(2), confirm: z.literal(true), retryCapSeconds: z.literal(60),
  }),
  exchanges: z.tuple([
    z.tuple([z.literal(exchanges[0]), z.literal("topic"), z.literal(true)]),
    z.tuple([z.literal(exchanges[1]), z.literal("topic"), z.literal(true)]),
  ]),
  queues: z.tuple([
    z.strictObject({ name: primaryQueueName, durable: z.literal(true), dlx: label }),
    z.strictObject({ name: label, durable: z.literal(true), dlx: z.null() }),
  ]),
  bindings: z.tuple([
    z.tuple([z.literal("EVT-B01"), z.literal("EVT-B02"), label, label, label]),
    z.tuple([z.literal("EVT-B01"), z.literal("EVT-B03"), label, label, label]),
  ]),
  consume: z.strictObject({
    id: z.literal("EVT-C01"),
    noAck: z.literal(false),
    nackRequeue: z.literal(false),
    retryQueues: z.literal(0),
    reconnectMs: z.literal(1000),
    cacheEntries: z.literal(5000),
    optional: z.tuple([z.literal("revision")]),
    ignore: z.tuple([z.literal("branchName")]),
    occurredAt: z.literal("text"),
    lastUpdatedAt: z.literal("dateText"),
    order: z.literal("newerStock"),
  }),
  socket: z.strictObject({
    id: z.literal("EVT-C02"), event: z.literal("stock.updated"),
    audience: z.array(z.enum(["ADMIN", "EMPLOYEE"])).length(2),
  }),
  dashboard: z.tuple([z.literal("EVT-C03"), z.literal("snapshotMerge")]),
});

export type Pim = z.infer<typeof pimSchema>;
export type Psm = z.infer<typeof psmSchema>;

export function validatePim(input: unknown): Pim {
  return parseModel(pimSchema, input, (model) => {
    const [, producer] = model.publication;
    const [, consumer, name] = model.subscription;
    const issues = duplicates(model.components, ["components"]);
    if (!model.components.includes(producer)) {
      issues.push(issue(["publication", 1], "missing_component", "El productor debe estar declarado."));
    }
    if (!model.components.includes(consumer)) {
      issues.push(issue(["subscription", 1], "missing_component", "El consumidor debe estar declarado."));
    }
    if (!amqpNameFits(`realtime.${name}.v${model.event.version}.dlq`)) {
      issues.push(issue(["subscription", 2], "amqp_length", "La DLQ derivada supera 255 bytes UTF-8."));
    }
    return issues;
  });
}

function amqpNameFits(name: string): boolean {
  return Buffer.byteLength(name, "utf8") <= 255;
}

export function validatePsm(input: unknown): Psm {
  return parseModel(psmSchema, input, (model) => {
    const issues = duplicates(model.socket.audience, ["socket", "audience"]);
    const stockQueue = model.queues[0];
    const deadQueue = model.queues[1];
    function match(actual: string, expected: string, path: (string | number)[], code: string, message: string) {
      if (actual !== expected) issues.push(issue(path, code, message));
    }
    match(model.wireType, `${eventName}.v${model.version}`, ["wireType"], "version_suffix", "El tipo debe corresponder al evento y a la versión.");
    match(model.publish.key, model.wireType, ["publish", "key"], "routing_key", "La clave de publicación debe coincidir con wireType.");
    if (!stockQueue.name.endsWith(`.v${model.version}`)) {
      issues.push(issue(["queues", 0, "name"], "version_suffix", "El nombre de la cola debe terminar con el sufijo de la versión."));
    }
    match(deadQueue.name, `${stockQueue.name}.dlq`, ["queues", 1, "name"], "dlq_name", "La DLQ debe derivar de la cola principal con el sufijo .dlq.");
    if (!amqpNameFits(`${stockQueue.name}.dlq`) || !amqpNameFits(deadQueue.name)) {
      issues.push(issue(["queues", 1, "name"], "amqp_length", "La DLQ supera 255 bytes UTF-8."));
    }
    match(stockQueue.dlx, model.exchanges[1][0], ["queues", 0, "dlx"], "exchange_ref", "La cola principal debe apuntar al exchange de rechazo.");
    model.bindings.forEach(([, , queue, exchange, key], index) => {
      match(queue, model.queues[index].name, ["bindings", index, 2], "queue_ref", "El binding debe apuntar a su cola declarada.");
      match(exchange, model.exchanges[index][0], ["bindings", index, 3], "exchange_ref", "El binding debe apuntar a su exchange declarado.");
      match(key, model.wireType, ["bindings", index, 4], "routing_key", "La clave del binding debe coincidir con wireType.");
    });
    return issues;
  });
}
