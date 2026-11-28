# M-03 · Invariantes y operaciones de Inventory

| ID | Regla comprobada | Frontera |
| --- | --- | --- |
| INV-01 | Una fila de stock por `(variant_id, branch_id)`. La sucursal tiene FK local. Catalog se referencia por UUID. El snapshot de variante se une por UUID en consultas, sin FK. | SQL y lecturas del servicio. |
| INV-02 | `onHand ≥ 0`, `reserved ≥ 0`, `reserved ≤ onHand`. Cantidad positiva para reserva o movimiento. | CHECK y validación de entradas. |
| INV-03 | `available = onHand - reserved`. Agotado cuando vale cero. Actualización condicional de reserva exige `available ≥ quantity`. | SQL y mapeo de stock. |
| INV-04 | Bajo stock si `reorderPoint ≠ null ∧ available ≤ reorderPoint`. Umbral no negativo. El evento bajo stock se produce en cada cambio que cumple el predicado, aunque el saldo anterior ya fuera bajo. `reorder_point = COALESCE(nuevo, actual)` conserva el valor existente si se omite o es nulo en este camino. | Consulta, movimiento, encolado y límites de API. |
| INV-05 | Revisión inicial 1. Trigger incrementa por UPDATE. Dominio SQL 1–9007199254740991. | Migración 003, DTO de salida y evento. |
| INV-06 | `(actor, idempotency_key)` es único en reservas y, por separado, en operaciones de reserva. Operaciones tienen además unicidad por `(reservation_id, operation)`. Clave de Orders, recortada, máximo 200 caracteres. | Servicio y SQL. |
| INV-07 | Cada modificación de stock y sus mensajes se guardan atómicamente en Inventory. La reposición por cancelación deduplica por eventId. | Transacciones e historial. |

Para una clave de reserva existente, Inventory devuelve la reserva registrada sin comparar el payload nuevo. Para una clave de transición existente, devuelve la reserva asociada a esa operación previa. RN-03 de la auditoría es transversal y Orders sí compara el hash de la intención. El modelo de Inventory conserva esa diferencia. El movimiento manual no lleva el contrato de clave de reserva.

| Operación | Guardia y estado | Δ físico, Δ reservado | Efectos |
| --- | --- | --- | --- |
| Reservar | Origen privado Orders. Stock existente y disponible ≥ q. | 0, +q | RESERVED con `expiresAt` y auditoría. Se encola stock. Esta ruta no inserta movimiento por la creación de reserva. |
| Confirmar | RESERVED vigente, bloqueo de fila, físico y reservado ≥ q. | −q, −q | COMMITTED, timestamp, movimiento, auditoría, operación y outbox. |
| Liberar | RESERVED vigente y reservado ≥ q. | 0, −q | RELEASED, timestamp, movimiento, auditoría, operación y outbox. |
| Vencer | RESERVED con fecha ≤ ahora. Barrido por hasta 100 filas con `FOR UPDATE SKIP LOCKED` o vencimiento al transicionar. | 0, −q | EXPIRED, timestamp de liberación, movimiento, auditoría y outbox. La detección al transicionar confirma este vencimiento antes de responder 409. |
| Mover | ADMIN/EMPLOYEE, q > 0, física nueva ≥ reservado. | RECEIPT/ADJUSTMENT_IN +q; ADJUSTMENT_OUT/PHYSICAL_SALE −q, reservado 0 | Movimiento, auditoría y outbox. PHYSICAL_SALE es también un tipo de movimiento manual. La caja integrada en Orders usa reserva y commit. |
| Reponer cancelación | Evento `order.cancelled.v1` válido, por eventId y líneas de la orden. | +q, 0 | Movimiento de reposición, auditoría y evento. |

El TTL de reserva configurado en Compose base es 900 s. Una reserva ya terminal se devuelve tal como está al transicionar, salvo las condiciones de validación y replay anteriores. Un caso de agotado en el UPDATE de reserva devuelve 409 después de que la transacción pueda confirmar las expiraciones ejecutadas en ese intento. En el futuro PIM interesan la regla de umbral, el saldo y las guardias. El PSM tendrá que preservar pares de claves, diferencias entre replay y error, transacciones, revisión y los contratos externos.

[Servicio](../../../services/inventory-service/src/inventory/inventory.service.ts) · [Migraciones](../../../services/inventory-service/migrations) · [Compose](../../../compose.yaml) · [Pruebas](../../../services/inventory-service/test/inventory.service.spec.ts) · [Umbral](../../../tests/inventory-replenishment.test.ts).
