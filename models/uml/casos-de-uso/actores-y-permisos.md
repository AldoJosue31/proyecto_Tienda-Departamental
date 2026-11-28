# Actores, roles y permisos

| ID | Actor | Autorización real | Acciones y límites |
| --- | --- | --- | --- |
| A-01 | Visitante | Público | Catálogo publicado, bolsa en el navegador, login y registro público. Puede consultar variantes/stock publicado donde la web lo ofrece. |
| A-02 | Cliente pendiente | Cuenta CUSTOMER pendiente. La confirmación y reenvío usan contratos públicos de alta. | Confirmar desafío y solicitar reenvío sujeto a límites. El estado pendiente impide obtener una sesión utilizable. |
| A-03 | Cliente autenticado | CUSTOMER activo y versión de identidad válida. | Bolsa propia, compra ONLINE y cupón propio. Lectura/cancelación de pedidos propios según elegibilidad. Estado de envíos propios con datos internos omitidos. |
| A-04 | Administrador | ADMIN activo. | Gestión de catálogo, promociones y empleados. Dashboard, informes y CRM. Venta física y movimientos. Puede operar cualquier envío, asignar un empleado habilitado, publicar con la asignación válida y confirmar entrega. |
| A-05 | Empleado | EMPLOYEE activo. | Operación, venta física, lecturas de pedidos de operación y gestión de stock. Envíos según guardias de asignación. Socket.IO admite este rol. Dashboard, gestión de personal, catálogo, promociones y CRM se reservan a ADMIN. |
| A-06 | Cajero | Perfil de operación sobre ADMIN o EMPLOYEE. | Registra venta PHYSICAL con cliente opcional y usa el stock común. |
| A-07 | Encargado de inventario | Perfil de operación sobre ADMIN o EMPLOYEE. | Consulta de stock y mínimos, y registro de movimientos. Las reservas de checkout provienen del contrato privado. |
| A-08 | Preparador | Perfil de operación sobre ADMIN o EMPLOYEE. | Pasa el envío a PACKING y lo despacha con dirección y repartidor. Un EMPLOYEE puede intervenir si está libre o le está asignado y solo puede asignarse a sí mismo. |
| A-09 | Repartidor | Identidad EMPLOYEE habilitada para aparecer en el directorio y asignación local de Logistics. | Lista sus envíos asignados PACKING o SHIPPED. Publica ubicación propia en tránsito y confirma entrega propia. ADMIN también tiene autorización operativa sobre la entrega. |
| A-10 | Servicios internos | Credenciales específicas de servicio, redes privadas y contratos AMQP. | Reserva/liquidación de stock y cupones, directorios, cancelación predespacho, estado de identidad y proyecciones. Cada frontera comprueba su contrato. |

Los perfiles A-06 a A-09 describen responsabilidades que pueden solaparse. Los roles admitidos en JWT son ADMIN, EMPLOYEE y CUSTOMER. El estado de cuenta, la versión de identidad, la versión del envío, la propiedad de un pedido y la asignación son controles distintos. El acceso al socket y el acceso al Dashboard son fronteras diferentes. El envío de ubicación por Socket.IO se difunde a las conexiones operativas autenticadas sin filtro por envío. La UI de cliente usa su lectura HTTP autorizada.

Fuentes principales: [sesión web](../../../src/lib/auth/session.server.ts), [roles web](../../../src/lib/auth/roles.ts), [controladores de alta](../../../services/auth-service/src/onboarding/onboarding.controller.ts), [Orders](../../../services/orders-service/src/orders/orders.controller.ts), [Inventory](../../../services/inventory-service/src/inventory/inventory.controller.ts), [Logistics](../../../services/logistics-service/src/shipments/shipments.controller.ts) y [Realtime](../../../services/realtime-service/src/realtime/realtime.gateway.ts).
