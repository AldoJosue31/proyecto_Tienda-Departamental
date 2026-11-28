# Mapa de productores y consumidores

Los nombres de cola son los declarados o enlazados por los consumidores. «Sin binding identificado» se refiere a los servicios del árbol revisado.

| Evento AMQP | Productor | Consumidor y cola | Consecuencia comprobada |
| --- | --- | --- | --- |
| `order.created.v1` | Orders | Sin binding identificado | Publicado desde el mismo outbox que la confirmación. |
| `order.completed.v1` | Orders | Analytics `analytics.projections.v1`, CRM `crm.order-projections.v1`, Logistics `logistics.order-events.v1` | Proyecciones de ventas y compras. Logistics crea envío solo para ONLINE. |
| `order.cancelled.v1` | Orders | Inventory `inventory.order-cancelled.v1`, más Analytics, CRM y Logistics en sus colas anteriores | Reposición idempotente y compensación de proyecciones. Logistics protege los envíos ya despachados o entregados. |
| `inventory.stock.changed.v1` | Inventory | Realtime `realtime.inventory-stock.v1`, Analytics `analytics.projections.v1` | `stock.updated` a operación conectada, y proyección de saldo. |
| `inventory.low-stock.v1` | Inventory | Sin binding identificado | Publicación si hay umbral y disponible ≤ umbral. La interfaz calcula indicadores de mínimos con el saldo y el umbral. |
| `promotion.activated.v1`, `promotion.expired.v1` | Pricing | Sin binding identificado | Publicación de cambio de estado de promoción. |
| `shipment.status.changed.v1` | Logistics | Sin binding identificado | Publicación del estado auditado. |
| `shipment.tracking.updated.v1` | Logistics | Realtime `realtime.courier-tracking.v1` | Emisión de `courier.location.updated` a operación conectada. |
| `coupon.email.requested.v1` | CRM | Notification `notification.coupon-emails.v1` | Procesamiento de correo. CRM emite primero el derecho en Pricing por HTTP. |
| `notification.sent.v1`, `notification.simulated.v1`, `notification.failed.v1` | Notification | CRM `crm.campaign-delivery-status.v1` | Actualización de resultado de destinatario. |
| `auth.email.verification.requested.v1`, `auth.employee.invitation.requested.v1` | Auth | Notification `notification.auth-onboarding.v1` | Autorizar entrega de alta y procesar correo. |
| `auth.email.delivery.updated.v1` | Notification | Auth `auth.onboarding-delivery.v1` | Actualizar resultado del desafío según intento. |

### Fuentes de bindings

[Inventory](../../../services/inventory-service/src/events/order-cancelled.consumer.ts) · [Analytics](../../../services/analytics-service/src/analytics/analytics.consumer.ts) · [CRM compras](../../../services/crm-service/src/crm/crm.consumer.ts) · [CRM resultados](../../../services/crm-service/src/crm/campaign-delivery.consumer.ts) · [Logistics](../../../services/logistics-service/src/shipments/shipments.consumer.ts) · [Realtime stock](../../../services/realtime-service/src/realtime/inventory-stock.consumer.ts) · [Realtime ubicación](../../../services/realtime-service/src/realtime/courier-tracking.consumer.ts) · [Notification cupones](../../../services/notification-service/src/notifications/notification.consumer.ts) · [Notification alta](../../../services/notification-service/src/onboarding/onboarding.consumer.ts) · [Auth](../../../services/auth-service/src/onboarding/onboarding-events.service.ts).
