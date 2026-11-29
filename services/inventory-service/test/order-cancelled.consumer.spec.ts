import { Logger } from "@nestjs/common";
import { connect, type ConsumeMessage } from "amqplib";
import { afterEach, describe, expect, it, vi } from "vitest";

import { OrderCancelledConsumer } from "../src/events/order-cancelled.consumer";
import type { InventoryService } from "../src/inventory/inventory.service";

vi.mock("amqplib", () => ({ connect: vi.fn() }));

function pending() {
  let resolve!: () => void;
  const promise = new Promise<void>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

const envelope = {
  eventId: "f0900000-0000-4000-8000-000000000001",
  eventType: "order.cancelled.v1",
  occurredAt: "2026-11-29T00:00:00.000Z",
  correlationId: "f09-synthetic-cancellation",
  producer: "orders-service",
  data: {
    orderId: "f0900000-0000-4000-8000-000000000002",
    channel: "ONLINE",
    status: "CANCELLED",
    items: [{
      variantId: "f0900000-0000-4000-8000-000000000003",
      branchId: "f0900000-0000-4000-8000-000000000004",
      quantity: 1,
    }],
  },
};

function delivery() {
  return {
    content: Buffer.from(JSON.stringify(envelope)),
    fields: {
      consumerTag: "f09", deliveryTag: 1, redelivered: false,
      exchange: "departamental.events", routingKey: "order.cancelled.v1",
    },
    properties: { headers: {} },
  } as ConsumeMessage;
}

function fixture(consumeReady: Promise<void> = Promise.resolve()) {
  const original = delivery();
  const restoreCancelledOrder = vi.fn<InventoryService["restoreCancelledOrder"]>();
  const channel = {
    on: vi.fn(),
    assertExchange: vi.fn(),
    assertQueue: vi.fn(),
    bindQueue: vi.fn(),
    prefetch: vi.fn(),
    consume: vi.fn(async (_queue: string, callback: (message: ConsumeMessage) => void) => {
      callback(original);
      await consumeReady;
    }),
    ack: vi.fn(),
    nack: vi.fn(),
    sendToQueue: vi.fn(),
    waitForConfirms: vi.fn(),
  };
  const connection = {
    on: vi.fn(),
    createConfirmChannel: vi.fn().mockResolvedValue(channel),
    close: vi.fn().mockResolvedValue(undefined),
  };
  vi.mocked(connect).mockResolvedValue(connection as unknown as Awaited<ReturnType<typeof connect>>);
  vi.spyOn(Logger.prototype, "warn").mockImplementation(() => undefined);
  const consumer = new OrderCancelledConsumer({ restoreCancelledOrder } as unknown as InventoryService, {
    environment: "development",
    rabbitmqUrl: "amqp://localhost",
    consumerRetryLimit: 2,
  });
  return { channel, consumer, original, restoreCancelledOrder };
}

describe("settlement of order.cancelled.v1", () => {
  let consumer: OrderCancelledConsumer;
  afterEach(async () => {
    await consumer.onModuleDestroy();
  });

  it("processes a delivery before consume resolves and ACKs after restitution", async () => {
    const consumeReady = pending();
    const restitution = pending();
    const test = fixture(consumeReady.promise);
    consumer = test.consumer;
    test.restoreCancelledOrder.mockImplementation(async () => {
      await restitution.promise;
    });
    consumer.onModuleInit();
    await vi.waitFor(() => expect(test.restoreCancelledOrder).toHaveBeenCalledExactlyOnceWith(envelope));
    expect(test.channel.ack).not.toHaveBeenCalled();
    expect(test.channel.nack).not.toHaveBeenCalled();

    restitution.resolve();
    await vi.waitFor(() => expect(test.channel.ack).toHaveBeenCalledExactlyOnceWith(test.original));
    consumeReady.resolve();
  });

  it("ACKs a failed restitution only after confirming a persistent retry", async () => {
    const confirms = pending();
    const test = fixture();
    consumer = test.consumer;
    test.restoreCancelledOrder.mockRejectedValue(new Error("synthetic database failure"));
    test.channel.waitForConfirms.mockReturnValue(confirms.promise);
    consumer.onModuleInit();
    await vi.waitFor(() => expect(test.channel.waitForConfirms).toHaveBeenCalledTimes(1));
    expect(test.channel.sendToQueue).toHaveBeenCalledExactlyOnceWith(
      "inventory.order-cancelled.v1.retry", test.original.content,
      expect.objectContaining({ messageId: envelope.eventId, deliveryMode: 2, headers: { "x-retry-count": 1 } }),
    );
    expect(test.channel.ack).not.toHaveBeenCalled();
    expect(test.channel.nack).not.toHaveBeenCalled();

    confirms.resolve();
    await vi.waitFor(() => expect(test.channel.ack).toHaveBeenCalledExactlyOnceWith(test.original));
  });

  it("requeues the original delivery when retry publication is unconfirmed", async () => {
    const test = fixture();
    consumer = test.consumer;
    test.restoreCancelledOrder.mockRejectedValue(new Error("synthetic database failure"));
    test.channel.waitForConfirms.mockRejectedValue(new Error("synthetic broker failure"));
    consumer.onModuleInit();
    await vi.waitFor(() => expect(test.channel.nack).toHaveBeenCalledExactlyOnceWith(test.original, false, true));
    expect(test.channel.ack).not.toHaveBeenCalled();
  });
});
