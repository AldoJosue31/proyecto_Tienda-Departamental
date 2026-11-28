# Piloto M-03 · Inventory

F06 integra RF-10 en el microservicio Inventory. La resta de existencias, el predicado de inventario bajo para eventos y los límites de entrada proceden de M-03. El candidato conserva la negociación de reservas y la persistencia de la línea base de Inventory de `e5b6e2b`. Los archivos funcionales de Inventory en esa revisión coinciden con V0.

## Modelo y puntos de integración

| Etapa | Artefacto y responsabilidad |
| --- | --- |
| RF-10 → INV-01–07 | [Ficha técnica](../../models/uml/clases/inventario.md) · [UML estructural](../../models/uml/clases/M-03-inventario.puml) · [ER-03](../../models/uml/datos/ER-03-inventory.puml) · [SEQ-03](../../models/uml/secuencia/SEQ-03-reserva-y-stock.puml) |
| Metamodelo y PIM | [Metamodelo](../../models/metamodels/M-03.ts) · [PIM](../../models/pim/M-03.json). Modelan la clave, el saldo, la nulabilidad, la revisión y las fronteras de persistencia. |
| M2M → PSM → M2T | [Transformación](../../models/transformations/M-03.m2m.ts) · [PSM](../../models/psm/M-03.json) · [Emisor](../../models/transformations/M-03.m2t.ts). El perfil de plataforma traduce el predicado `le` al opcode `nullableLte` y lleva los límites a constantes. |
| Consumidores TypeScript | [`stock-rules.generated.ts`](../../services/inventory-service/src/generated/stock-rules.generated.ts). `toStock` usa `availableStock`, y `enqueueStockEvents` usa `isLowStock` para el segundo evento de cada cambio bajo. [Servicio](../../services/inventory-service/src/inventory/inventory.service.ts) |
| Validación HTTP | `CreateMovementDto` y `CreateReservationDto` usan los límites generados en los mismos decoradores. Se preservan conversión numérica, enteros, opcionalidad, roles y mensajes. [DTO](../../services/inventory-service/src/inventory/inventory.dto.ts) |

## Invariantes y fronteras

Disponible es `onHand - reserved`. Disponible cero significa agotado, incluso con físico positivo completamente reservado. Un umbral presente incluye la igualdad y un umbral nulo se excluye de inventario bajo. En PostgreSQL, `listLowStock` conserva `reorder_point IS NOT NULL AND (on_hand - reserved) <= reorder_point`. En un movimiento, `COALESCE` conserva el umbral actual tanto para `null` como para un valor omitido. [Servicio de Inventory](../../services/inventory-service/src/inventory/inventory.service.ts)

La cantidad de entrada admite enteros de 1 a 1 000 000. El umbral de entrada admite enteros de 0 a 1 000 000 o ausencia. Los DTO convierten una cadena numérica válida antes de comprobar sus límites. Un físico acumulado de 1 000 001 sigue siendo válido. PostgreSQL conserva los límites de INTEGER para saldos y la revisión BIGINT entre 1 y el entero seguro máximo de JavaScript. El servicio conserva la conversión de revisión a `number`. [Límites](../../models/psm/M-03.json) · [Migración de revisión](../../services/inventory-service/migrations/003_stock_revision.sql)

PostgreSQL aplica la unicidad por variante y sucursal, `0 ≤ reserved ≤ onHand`, restricciones de umbral y cantidad, incremento de revisión y claves de idempotencia. Los cambios atómicos de saldo, `FOR UPDATE`, los bloqueos de idempotencia y `SKIP LOCKED` siguen en las transacciones que los necesitan. Inventario guarda allí saldo, auditoría, movimientos y outbox. Una reserva simultánea sobre la última unidad produjo un éxito y un `OUT_OF_STOCK`. Al expirar una reserva durante el commit, se confirmó su liberación antes de responder `RESERVATION_EXPIRED`. La reposición de un mensaje de cancelación repetido se aplicó una sola vez. [Esquema y restricciones](../../services/inventory-service/migrations/001_inventory_schema.sql) · [Oráculos de integración](evidencias/f06/reproduccion/inventory.mjs)

## Comparación y equivalencia SQL

| Verificación | Resultado |
| --- | --- |
| Vitest específico de Inventory | 13/13 antes y 13/13 después. |
| Suite real de caracterización | 7/7 antes y 7/7 después usando el mismo archivo de pruebas. Los siete informes normalizados coinciden. |
| Matriz diferencial | 7/7 con el mismo resultado en SQL y TypeScript generado. La consulta HTTP coincide con el predicado aquí y la emisión de bajo stock confirma cada frontera. Incluye disponible 5 frente a 4, 5, 6 y nulo, umbral cero, agotado por reserva y por físico cero, y máximo de DTO. |
| Restricciones reales | Se verificaron ocho rechazos de PostgreSQL y la lectura HTTP con INTEGER y revisión BIGINT en sus máximos admitidos. Los DTO rechazaron negativos, cero en cantidad, fracciones y exceso de tope. |
| Infraestructura y paquete | 89/89 pruebas MDD, cinco comandos MDD, lint, typecheck y build independiente. |

La comparación registró status y mensajes HTTP, saldos, revisión, movimientos, reservas, auditoría y payload de outbox. Los UUID y timestamps se usan para operar los fixtures y se excluyen de la comparación. La carrera se compara por cantidad de efectos y par de status, con independencia de cuál solicitud llegó primero. [Resultados y comandos](evidencias/f06/resultado.json)

## Mutación y reversión

En una copia independiente, `low[1]` pasó de `le` a `lt`. Cambiaron el PIM, el PSM y `stock-rules.generated.ts`. Con físico 7, reservado 2 y umbral 5, la reserva real devolvió HTTP 201 en ambos ensayos. El predicado pasó de `true` a `false` y el outbox pasó de un evento `inventory.low-stock.v1` a cero. `inventory.stock.changed.v1` se confirmó en ambos ensayos y `GET /inventory/low-stock` conservó su igualdad por SQL. El contraste fue intencional en el contenedor mutado. La generación temporal verificó los hashes de los modelos y las salidas de M-01 y M-05. El `mdd:check` final validó el árbol canónico. [Hashes y prueba aislada](evidencias/f06/resultado.json)

Para revertir la integración, restaurar `inventory.service.ts` e `inventory.dto.ts` desde `e5b6e2b` en una nueva revisión, reconstruir Inventory y repetir los dos grupos T-M-03. El formato de persistencia y los artefactos canónicos permiten la reversión sin migración.

La verificación cubre RF-10 en Inventory sobre PostgreSQL 16.16 y RabbitMQ real. Usa HTTP directo al microservicio con Auth sintético y la credencial privada exclusiva del stack. La interfaz web y el consumo por Realtime corresponden a sus escenarios de regresión. F07 puede partir del mismo `inventory.stock.changed.v1` para conectar M-05 previa autorización. RNF-09 y RNF-10 conservan su alcance de aprobación, medición y comparación transversal. [Reproducción y límites](evidencias/f06/README.md)
