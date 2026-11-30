// @generated MDD v1 | M-03 | models/psm/M-03.json | npm run mdd:generate
// Editar el PIM o la transformación y regenerar.

// INV-01, INV-02: clave y restricciones de saldo en SQL.
// INV-05, INV-06, INV-07: revisión, replay y outbox en persistencia y servicio.

// INV-02, INV-04: límites de entrada de movimiento, reserva y punto de reorden.
export const QUANTITY_MIN = 1;
export const QUANTITY_MAX = 1000000;
export const REORDER_POINT_MIN = 0;
export const REORDER_POINT_MAX = 1000000;

// INV-03
export function availableStock(onHand: number, reserved: number): number {
  return onHand - reserved;
}

// INV-04
export function isLowStock(available: number, reorderPoint: number | null): boolean {
  return reorderPoint !== null && available <= reorderPoint;
}
