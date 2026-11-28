# M-01 · Política de Pick & Pack

El agregado es un envío de Logistics. La máquina describe los estados persistidos en el campo `status`. El evento `order.completed.v1` crea como máximo un envío por `orderId`, solo con canal ONLINE. El consumidor reclama `eventId` y serializa la proyección y la cancelación por orden. Una marca de cancelación previa hace que un evento de compra tardío proyecte directamente CANCELLED. Los envíos anteriores pueden conservar canal nulo.

| ID | Disparador y origen | Guardias comprobadas | Efecto |
| --- | --- | --- | --- |
| PP-T01 | `changeStatus` PENDING → PACKING | ADMIN o EMPLOYEE. Para EMPLOYEE, repartidor inexistente o propio. Versión igual. | Incrementa versión, fija `packed_at`, registra actor y origen OPERATIONS y encola cambio de estado. |
| PP-T02 | `changeStatus` PACKING → SHIPPED | Misma regla de rol y versión. `courier_id` y `delivery_address` presentes. | Incrementa versión, fija `shipped_at`, audita y encola. |
| PP-T03 | `changeStatus` SHIPPED → DELIVERED | Versión igual. ADMIN o EMPLOYEE con UUID igual al del repartidor asignado. | Incrementa versión, fija `delivered_at`, audita y encola. |
| PP-T04 | Cancelación privada de Orders o proyección de `order.cancelled.v1` | PENDING o PACKING. La ruta privada usa credencial de Orders y bloqueo por orden. El consumidor deduplica por evento. | Incrementa versión, fija `cancelled_at`, audita con origen SYSTEM u ORDER_EVENT y encola `shipment.status.changed.v1`. |
| PP-T05 | `assignTracking` en PENDING, PACKING o SHIPPED | Directorio Auth confirma empleado habilitado. Dirección no vacía, máx. 500 caracteres. ADMIN puede elegir empleado. EMPLOYEE se autoasigna y solo opera envío libre o propio. Versión igual. | Actualiza repartidor y dirección, incrementa versión y audita con el mismo estado. Esta operación carece de emisión de cambio de estado. |
| PP-T06 | `recordCourierLocation` en SHIPPED | EMPLOYEE publica con su UUID, ADMIN puede publicar para el repartidor indicado. El UUID debe coincidir con el asignado al envío. Coordenadas válidas, origen DEVICE, DEMO o MANUAL y fecha válida. | Solo persiste si el timestamp supera el de la última señal del repartidor. Encola `shipment.tracking.updated.v1` cuando hay cambio. No incrementa la versión del envío. |

En PP-T03, el caso de dato heredado sin repartidor solo admite ADMIN. DELIVERED y CANCELLED son terminales para cambios de estado. La ubicación proviene de la fila del repartidor y su frescura es `RECENT` hasta cinco minutos inclusive, `STALE` después o si el timestamp es inválido, y `UNAVAILABLE` si falta. La lectura del cliente se limita a sus envíos y oculta seguimiento operativo.

### Precedencia y concurrencia

1. `changeStatus` comprueba UUID, estado solicitado y versión, bloquea la fila y responde 404 si falta el envío.
2. Si EMPLOYEE intenta operar un envío asignado a otra persona, responde 403 `SHIPMENT_NOT_ASSIGNED`. Una versión obsoleta produce 409 `SHIPMENT_VERSION_CONFLICT`.
3. Si el destino es DELIVERED, la entrega por EMPLOYEE exige asignación propia. Si el destino es SHIPPED y faltan datos, responde 422 `TRACKING_REQUIRED` antes de revisar la arista. Una arista ilegal produce 409 `INVALID_SHIPMENT_TRANSITION`.
4. El cambio, historial y outbox se guardan juntos. El UPDATE también comprueba la versión. La asignación usa el mismo bloqueo y versión, por lo que el despacho posterior requiere la versión devuelta tras asignar.
5. Si no hay envío, la ruta interna registra la marca y devuelve `NOT_PROJECTED`. Si ya está cancelado devuelve `CANCELLED` sin otro cambio. Si está SHIPPED o DELIVERED devuelve 409 `ORDER_ALREADY_DISPATCHED`. El evento tardío de cancelación conserva el estado de esos dos casos y almacena la marca, con la fecha más temprana disponible.

La matriz de transiciones es la entrada descriptiva para Fase 03. Los perfiles A-08 y A-09 son responsabilidades operativas. Los futuros oráculos deben comparar estado, versión, timestamp, actor, auditoría y outbox. El HTTP 409 histórico de la suite principal de Fase 01 sigue abierto.

[Implementación](../../../services/logistics-service/src/shipments/shipments.service.ts) · [Guardias de rutas](../../../services/logistics-service/src/shipments/shipments.controller.ts) · [Estado de Orders](../../../services/orders-service/src/orders/orders.service.ts) · [Pruebas de envíos](../../../services/logistics-service/test/shipments.service.test.ts) · [Autorización de reparto](../../../services/logistics-service/test/courier-authorization.test.ts).
