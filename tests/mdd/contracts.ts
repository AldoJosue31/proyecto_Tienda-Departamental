import type { InventoryStock } from "../../services/inventory-service/src/inventory/inventory.types";
import type { ShipmentActor, ShipmentStatus } from "../../services/logistics-service/src/shipments/shipments.types";
import type { RealtimeEventEnvelope, StockUpdatedEvent } from "../../services/realtime-service/src/realtime/realtime.types";
import {
  INVENTORY_PRODUCER, STOCK_CHANGED_TYPE, type StockChangedData,
} from "../../services/inventory-service/src/generated/stock-event.generated";
import { availableStock, isLowStock } from "../../services/inventory-service/src/generated/stock-rules.generated";
import {
  allowedOperationalTransition, evaluateChangeStatus, type ChangeStatusFacts, type PolicyFailure,
} from "../../services/logistics-service/src/generated/pick-pack.generated";
import { STOCK_BINDING } from "../../services/realtime-service/src/generated/stock-binding.generated";

export const transition: (from: ShipmentStatus, to: ShipmentStatus) => boolean = allowedOperationalTransition;
export const evaluate: (facts: ChangeStatusFacts & { actorRole: ShipmentActor["role"] }) => PolicyFailure | null = evaluateChangeStatus;
export const available: (onHand: InventoryStock["onHand"], reserved: InventoryStock["reserved"]) => InventoryStock["available"] = availableStock;
export const low: (available: InventoryStock["available"], reorderPoint: InventoryStock["reorderPoint"]) => boolean = isLowStock;

export function stockChanged(stock: InventoryStock): StockChangedData {
  return {
    variantId: stock.variantId, branchId: stock.branch.id, branchName: stock.branch.name,
    onHand: stock.onHand, reserved: stock.reserved, available: stock.available,
    reorderPoint: stock.reorderPoint, lastUpdatedAt: stock.lastUpdatedAt, revision: stock.revision,
  } satisfies StockChangedData;
}

type ReaderData = Omit<StockChangedData, "branchName" | "revision"> & { revision?: StockChangedData["revision"] };
type ReaderMetadata = Pick<RealtimeEventEnvelope, "eventId" | "occurredAt" | "correlationId">;
export function stockUpdated(event: ReaderMetadata, data: ReaderData): StockUpdatedEvent {
  return { ...data, ...event };
}

export const envelopeIdentity: Pick<RealtimeEventEnvelope, "eventType" | "producer"> = {
  eventType: STOCK_BINDING.routingKey,
  producer: STOCK_BINDING.producer,
};
export const producer: RealtimeEventEnvelope["producer"] = INVENTORY_PRODUCER;
export const matchingKeys: typeof STOCK_CHANGED_TYPE = STOCK_BINDING.routingKey;

export function negativeContracts(facts: ChangeStatusFacts, stock: Omit<StockChangedData, "revision">): void {
  // @ts-expect-error A terminal is part of ShipmentStatus, an arbitrary status is not.
  allowedOperationalTransition(facts.from, "UNKNOWN");
  // @ts-expect-error Only authenticated operating roles are supplied to the policy.
  evaluateChangeStatus({ ...facts, actorRole: "CUSTOMER" });
  // @ts-expect-error The reader accepts absent revision only. A new publication requires it.
  const missingRevision: StockChangedData = stock;
  // @ts-expect-error The reader's optional revision is never null.
  const nullRevision: ReaderData = { ...stock, revision: null };
  // @ts-expect-error The calculator accepts a nullable number, never textual input.
  isLowStock(stock.available, "5");
  void [missingRevision, nullRevision];
}
