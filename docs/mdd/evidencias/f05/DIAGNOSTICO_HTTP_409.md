# Diagnóstico del HTTP 409 en Pick & Pack

El caso histórico se reprodujo en la web y Logistics reconstruidos desde V0 (`fc297e3c514cd2f0134bfc637f2a018aa6565f75`) dentro del proyecto Compose `mdd-f05-pick-pack`. Hubo tres casos aprobados y un fallo esperado para la caracterización. Se conservaron el flujo y las expectativas originales en la reproducción, con puertos y registros adaptados a la copia aislada. Los demás servicios de soporte usaron imágenes locales fijadas por ID y volúmenes, redes, broker y credenciales propios. [Ejecuciones de F01](../v0/README.md#suite-playwright-principal) · [Log del navegador](logs/original-playwright.log)

## Secuencia observada

| Paso | Actor, solicitud y resultado |
| --- | --- |
| Proyección | Compra ONLINE de cliente sintético. El ADMIN autenticado abrió el tablero y localizó `envio-original-01` por `pedido-original-01`. El envío estaba PENDING, versión 1 y sin repartidor. |
| Asignación | El ADMIN, con permiso operativo, envió `PATCH /api/operations/shipments/:id/tracking` con versión 1, la cuenta EMPLOYEE habilitada y dirección sintética «Destino ficticio universitario, Centro CDMX». |
| Empaque concurrente con la asignación en el navegador | El caso pulsó «Iniciar empaque» antes de recibir la respuesta de asignación. `PATCH /api/operations/shipments/:id/status` envió `{"status":"PACKING","version":1}`. |
| Asignación confirmada | HTTP 200. Persistió PENDING, versión 2, repartidor y dirección. Se añadió un registro PENDING → PENDING de ADMIN y el outbox siguió con un evento de la proyección. |
| Empaque rechazado | La web devolvió HTTP 409, código `LOGISTICS_UNAVAILABLE` y mensaje «No fue posible consultar Logistics.». Se leyó la fila persistida y se reenvió la misma operación con el mismo rol por `PATCH /shipments/:id/status` del Gateway, que devolvió `SHIPMENT_VERSION_CONFLICT` con el mensaje «El envío fue actualizado por otra sesión. Actualiza el tablero e inténtalo de nuevo.». Se comprobó la correlación y que la fila, historial y contador de outbox permanecieran iguales tras el reenvío. |

El BFF conserva el status del Gateway y abstrae el código y el texto de Logistics. Los logs disponibles de F01 registran status y caso. En F05, las solicitudes del navegador, el reenvío directo y PostgreSQL identifican la rama de negocio. El filtro HTTP de Logistics omite el log de errores esperados, por lo que el código de dominio se obtuvo del cuerpo del reenvío. [Traza sanitizada](diagnostico-http-409.json) · [Filtro de Logistics](../../../../services/logistics-service/src/common/http-exception.filter.ts) · [Cliente del BFF](../../../../src/lib/logistics/pick-pack.server.ts)

## Clasificación y puerta de integración

- **A · conflicto de negocio legítimo.** `assignTracking` y `changeStatus` bloquean la misma fila. La asignación incrementó la versión sin cambiar PENDING. `changeStatus` leyó la versión 2 y rechazó la 1 en la guardia de versión, antes de evaluar `PENDING → PACKING`. ADMIN estaba autorizado, el repartidor y la dirección eran válidos y la transición era elegible con la versión vigente.
- **B · sincronización insuficiente de la prueba.** El caso histórico esperaba 200 al pulsar inmediatamente tras «Guardar asignación». Una compra nueva en V0 esperó el HTTP 200 y la actualización visible. La asignación produjo versión 2, empaque envió 2 y recibió PACKING/3 y despacho envió 3 y recibió SHIPPED/4. La corrección del caso histórico espera esas señales, conservando el 200 como expectativa.
- **C · ventana de concurrencia preexistente en la interfaz.** Durante una asignación pendiente, el tablero permite emitir un comando con la versión anterior. El control optimista la protege y el usuario puede reintentar tras sincronizar. Como mejora independiente, el dueño de la web puede valorar deshabilitar el avance durante la asignación y habilitarlo tras actualizar el envío en caché. Esa coordinación pertenece a la interfaz y queda fuera del cambio de Logistics.

La prueba sincronizada y el rechazo explícito de la versión obsoleta establecen una línea base para M-01. La clasificación corresponde al 409 de empaque observado. Una carrera entre dos comandos de estado se comprueba como caso separado. [Caso V0 del 409 reproducido](logs/original-playwright.log) · [Prueba dirigida](../../../../e2e/mdd/pick-pack.spec.ts)
