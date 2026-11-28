import type { STOCK_BINDING } from "../generated/stock-binding.generated";

export interface StockUpdatedEvent {
  eventId: string;
  occurredAt: string;
  correlationId: string | null;
  variantId: string;
  branchId: string;
  onHand: number;
  reserved: number;
  available: number;
  reorderPoint: number | null;
  lastUpdatedAt: string;
  revision?: number;
}

export interface RealtimeEventEnvelope {
  eventId: string;
  eventType: typeof STOCK_BINDING.routingKey;
  occurredAt: string;
  correlationId: string | null;
  producer: typeof STOCK_BINDING.producer;
  data: Record<string, unknown>;
}

export interface CourierLocationUpdatedEvent {
  eventId: string;
  occurredAt: string;
  correlationId: string | null;
  shipmentId: string;
  courierId: string;
  location: {
    latitude: number;
    longitude: number;
    recordedAt: string;
    source?: "DEVICE" | "DEMO" | "MANUAL";
  };
}

export interface CourierTrackingEnvelope {
  eventId: string;
  eventType: "shipment.tracking.updated.v1";
  occurredAt: string;
  correlationId: string | null;
  producer: "logistics-service";
  data: Record<string, unknown>;
}
