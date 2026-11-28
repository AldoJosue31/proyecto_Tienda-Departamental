# M-05 · Contrato de stock hacia Realtime

| ID | Elemento comprobado | Comportamiento |
| --- | --- | --- |
| EVT-P01 | Inventory, `inventory_outbox_events` | Persiste con el stock. Reclama trabajo con `FOR UPDATE SKIP LOCKED`, publica con confirmación y marca publicado tras confirmación. Si falla, reprograma con backoff limitado a 60 s. Una confirmación ambigua puede generar reentrega. |
| EVT-B01 | RabbitMQ, `departamental.events` | Exchange topic durable. Clave exacta `inventory.stock.changed.v1`, mensajes persistentes con ID de evento. |
| EVT-B02 | Realtime, `realtime.inventory-stock.v1` | Cola durable, binding exacto a EVT-B01, `noAck: false`. |
| EVT-B03 | Realtime, `departamental.events.dlx` → `realtime.inventory-stock.v1.dlq` | Exchange topic y cola duraderos, misma clave de stock. NACK sin requeue en errores de consumo. El enlace de stock carece de cola TTL de reintentos. La cola de cancelación de Inventory sí tiene otro diseño. |
| EVT-C01 | `InventoryStockConsumer` | ACK tras consumir, incluidos repetidos y obsoletos. Reconexión al broker tras 1 s. Cachés volátiles de 5,000 IDs y 5,000 pares sucursal/variante. |
| EVT-C02 | `RealtimeGateway` | Traduce al evento Socket.IO `stock.updated`. Ruta `/realtime/socket.io` vía Kong, cookie `departamental_access`. Revalida origen, JWT, rol ADMIN/EMPLOYEE e identidad; verifica actividad de nuevo cada segundo. Emite a conexiones operativas. |
| EVT-C03 | Dashboard web ADMIN | Renderiza snapshot de Inventory, se suscribe al socket y mezcla cambios por revisión. Ante pérdida de conexión puede recargar snapshot por HTTP. Analytics recibe el mismo evento por su propio binding. |

**Envelope producido.** `eventId` UUID, `eventType = inventory.stock.changed.v1`, `occurredAt` ISO, `correlationId` cadena o nulo, `producer = inventory-service`, `data` objeto. El consumidor exige cadena para `occurredAt`. El payload lleva `variantId` y `branchId` UUID, `branchName`, `onHand`, `reserved`, `available` enteros seguros no negativos, `reorderPoint` entero seguro no negativo o nulo, `lastUpdatedAt` fecha parseable y `revision` entero seguro ≥1. Se valida `available = onHand - reserved`. La revisión puede faltar en mensajes heredados que acepte el consumidor. El nombre de sucursal lo usa Analytics y la proyección a `stock.updated` lo omite; el payload del socket aplana los campos validados más ID, fecha del evento y correlación.

**Orden.** La primera actualización válida por clave puede emitirse. Con revisión conocida, se admite una revisión estrictamente superior y se ignoran mensajes sin revisión. Si ambos eventos carecen de revisión se exige un `lastUpdatedAt` posterior. Un mensaje con revisión puede sustituir a uno heredado sin revisión. La memoria del consumidor expira por capacidad o reinicio, por lo que la deduplicación no es una garantía persistente. El dashboard mantiene su propia comparación con el snapshot.

En Fase 03 estos IDs permiten identificar productor, contrato, binding, consumidor, políticas de error y proyección sin interpretar el dibujo. El binding y la DLQ son elementos distintos de la política de reintento del publicador.

[Productor](../../../services/inventory-service/src/inventory/inventory.service.ts) · [Outbox](../../../services/inventory-service/src/events/outbox.service.ts) · [Consumo](../../../services/realtime-service/src/realtime/inventory-stock.consumer.ts) · [Gateway](../../../services/realtime-service/src/realtime/realtime.gateway.ts) · [Kong](../../../infra/kong/kong.yml.template) · [Mezcla web](../../../src/lib/inventory/realtime.ts) · [Prueba del contrato](../../../services/realtime-service/test/inventory-stock.consumer.spec.ts).
