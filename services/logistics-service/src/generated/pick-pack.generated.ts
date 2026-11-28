// @generated MDD v1 | M-01 | models/psm/M-01.json | npm run mdd:generate
// Editar el PIM o la transformación y regenerar.

import type { ShipmentActor, ShipmentStatus } from "../shipments/shipments.types";

export interface ChangeStatusFacts {
  from: ShipmentStatus;
  to: ShipmentStatus;
  actorRole: ShipmentActor["role"];
  actorId: string;
  courierId: string | null;
  deliveryAddress: string | null;
  expectedVersion: number;
  actualVersion: number;
}

export type PolicyFailure =
  | "otherCourier"
  | "staleVersion"
  | "deliveryDenied"
  | "trackingRequired"
  | "illegalEdge";

const NEXT: Record<ShipmentStatus, readonly ShipmentStatus[]> = {
  CANCELLED: [],
  DELIVERED: [],
  PACKING: ["SHIPPED"], // PP-T02
  PENDING: ["PACKING"], // PP-T01
  SHIPPED: ["DELIVERED"], // PP-T03
};

// PP-T01: hito packed_at aplicado en Logistics.
// PP-T02: hito shipped_at aplicado en Logistics.
// PP-T03: hito delivered_at aplicado en Logistics.
// PP-T04: frontera externa en cancel.
// PP-T05: frontera externa en assignTracking.
// PP-T06: frontera externa en recordCourierLocation.

export function allowedOperationalTransition(from: ShipmentStatus, to: ShipmentStatus): boolean {
  return NEXT[from].includes(to);
}

export function evaluateChangeStatus(facts: ChangeStatusFacts): PolicyFailure | null {
  if (facts.actorRole === "EMPLOYEE" && facts.courierId && facts.courierId !== facts.actorId) {
    return "otherCourier";
  }
  if (facts.expectedVersion !== facts.actualVersion) {
    return "staleVersion";
  }
  if (facts.to === "DELIVERED" && facts.actorRole === "EMPLOYEE" && facts.courierId !== facts.actorId) {
    return "deliveryDenied";
  }
  if (facts.to === "SHIPPED" && (!facts.courierId || !facts.deliveryAddress)) {
    return "trackingRequired";
  }
  if (!allowedOperationalTransition(facts.from, facts.to)) {
    return "illegalEdge";
  }
  return null;
}
