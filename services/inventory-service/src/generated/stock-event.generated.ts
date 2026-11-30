// @generated MDD v1 | M-05 | models/psm/M-05.json | npm run mdd:generate
// Editar el PIM o la transformación y regenerar.

// EVT-P01: sobre, confirmación y reintento en el outbox.
// EVT-B01: tipo de evento y clave de publicación.
export const STOCK_CHANGED_TYPE = "inventory.stock.changed.v1";
export const INVENTORY_PRODUCER = "inventory-service";

export type StockChangedData = {
  available: number;
  branchId: string;
  branchName: string;
  lastUpdatedAt: string;
  onHand: number;
  reorderPoint: number | null;
  reserved: number;
  revision: number;
  variantId: string;
};
