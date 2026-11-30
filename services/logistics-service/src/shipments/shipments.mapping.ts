import type { QueryResultRow } from "pg";

import type { Role } from "../config/environment";
import type {
  CourierLocation,
  CourierLocationResponse,
  OrderChannel,
  Shipment,
  ShipmentItem,
  ShipmentStatus,
  ShipmentTracking,
  ShipmentTransition,
  TrackingFreshness,
} from "./shipments.types";

export interface ShipmentRow extends QueryResultRow {
  id: string;
  order_id: string;
  customer_id: string;
  branch_id: string;
  // Null is retained only for shipments created before channel propagation.
  // New events always write ONLINE; PHYSICAL events never create a shipment.
  channel: OrderChannel | null;
  currency: string;
  total: string | number;
  items: unknown;
  status: ShipmentStatus;
  version: number;
  courier_id: string | null;
  delivery_address: string | null;
  packed_at: Date | string | null;
  shipped_at: Date | string | null;
  cancelled_at: Date | string | null;
  delivered_at: Date | string | null;
  created_at: Date | string;
  updated_at: Date | string;
}

export interface CourierRow extends QueryResultRow {
  id: string;
  display_name: string;
  last_latitude: string | number | null;
  last_longitude: string | number | null;
  last_location_at: Date | string | null;
  last_location_source?: "DEVICE" | "DEMO" | "MANUAL" | null;
}

export interface TransitionRow extends QueryResultRow {
  id: string;
  from_status: ShipmentStatus | null;
  to_status: ShipmentStatus;
  actor_id: string | null;
  actor_role: Role | null;
  source: "ORDER_EVENT" | "OPERATIONS" | "SYSTEM";
  created_at: Date | string;
}

const TRACKING_STALE_AFTER_MILLISECONDS = 5 * 60 * 1_000;

export function trackingFreshness(recordedAt: string | null, now = Date.now()): TrackingFreshness {
  if (!recordedAt) return "UNAVAILABLE";
  const timestamp = Date.parse(recordedAt);
  if (Number.isNaN(timestamp) || now - timestamp > TRACKING_STALE_AFTER_MILLISECONDS) return "STALE";
  return "RECENT";
}

export function toShipment(row: ShipmentRow): Shipment {
  return {
    deliveredAt: isoOrNull(row.delivered_at),
    courierId: row.courier_id,
    id: row.id,
    orderId: row.order_id,
    customerId: row.customer_id,
    branchId: row.branch_id,
    channel: row.channel,
    currency: row.currency,
    total: toNumber(row.total),
    items: shipmentItems(row.items),
    status: row.status,
    version: row.version,
    packedAt: isoOrNull(row.packed_at),
    shippedAt: isoOrNull(row.shipped_at),
    cancelledAt: isoOrNull(row.cancelled_at),
    createdAt: iso(row.created_at),
    updatedAt: iso(row.updated_at),
  };
}

export function toShipmentTransition(row: TransitionRow, includeActors: boolean): ShipmentTransition {
  return {
    id: row.id,
    fromStatus: row.from_status,
    toStatus: row.to_status,
    actorId: includeActors ? row.actor_id : null,
    actorRole: includeActors ? row.actor_role : null,
    source: row.source,
    createdAt: iso(row.created_at),
  };
}

export function toCourierLocationResponse(courier: CourierRow | undefined): CourierLocationResponse | null {
  if (!courier) return null;
  const location = toCourierLocation(courier);
  return location ? { courierId: courier.id, location } : null;
}

export function toShipmentTracking(courier: CourierRow, deliveryAddress: string): ShipmentTracking {
  const location = toCourierLocation(courier);
  return {
    courier: { id: courier.id, name: courier.display_name },
    location,
    locationFreshness: trackingFreshness(location?.recordedAt ?? null),
    deliveryAddress,
  };
}

function toCourierLocation(courier: CourierRow): CourierLocation | null {
  if (courier.last_latitude === null || courier.last_longitude === null || !courier.last_location_at) return null;
  return {
    latitude: toNumber(courier.last_latitude),
    longitude: toNumber(courier.last_longitude),
    recordedAt: iso(courier.last_location_at),
    source: courier.last_location_source ?? "MANUAL",
  };
}

function shipmentItems(value: unknown): ShipmentItem[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is ShipmentItem => {
    if (typeof item !== "object" || item === null) return false;
    const fields = item as Record<string, unknown>;
    return typeof fields.productId === "string"
      && typeof fields.variantId === "string"
      && typeof fields.productName === "string"
      && typeof fields.sku === "string"
      && typeof fields.variantLabel === "string"
      && typeof fields.quantity === "number"
      && typeof fields.lineTotal === "number";
  });
}

export function iso(value: Date | string): string {
  return (value instanceof Date ? value : new Date(value)).toISOString();
}

export function isoOrNull(value: Date | string | null): string | null {
  return value ? iso(value) : null;
}

function toNumber(value: string | number | null): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
