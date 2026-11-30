# Modelos UML de la plataforma departamental

Fase 02 · revisión de entrada `0604c20ad27a9c3b999f953e146fee71154f5c62`. Las fuentes de aplicación coinciden con V0 `fc297e3c514cd2f0134bfc637f2a018aa6565f75`.

Las fuentes `.puml` y `.mmd` son editables. El SVG contiguo muestra el resultado de render. Las clases describen responsabilidades y conceptos de dominio. Los ER describen persistencia y claves foráneas locales. La [matriz de trazabilidad](../../docs/mdd/MATRIZ_TRAZABILIDAD.md#modelos-de-la-fase-02) enlaza con código, requisitos, actores, reglas y pruebas.

- [Casos de uso especificados](casos-de-uso/especificaciones.md) y [actores y permisos](casos-de-uso/actores-y-permisos.md).
- [M-01 · Política de Pick & Pack](estados/pick-pack.md), [M-03 · Invariantes de Inventory](clases/inventario.md) y [M-05 · Contrato de stock](eventos/inventory-realtime.md).
- [Mapa de eventos](eventos/mapa-de-eventos.md) y [guía de modelado](../../docs/mdd/MODELADO_UML.md).

## Contexto

| Modelo | Propósito | Fuente | Render |
| --- | --- | --- | --- |
| <a id="ctx-01"></a> CTX-01 | Actores externos, plataforma, cartografía y correo. | [CTX-01 editable](contexto/CTX-01-sistema.mmd) | [SVG](contexto/CTX-01-sistema.svg) |

## Casos de uso

| Modelo | Propósito | Fuente | Render |
| --- | --- | --- | --- |
| <a id="uc-01"></a> UC-01 | Panorama de acciones públicas, cliente, operación y administración. | [UC-01 editable](casos-de-uso/UC-01-general.puml) | [SVG](casos-de-uso/UC-01-general.svg) |
| <a id="uc-02"></a> UC-02 | Alta, compra online, caja y consulta propia. | [UC-02 editable](casos-de-uso/UC-02-cuentas-y-ventas.puml) | [SVG](casos-de-uso/UC-02-cuentas-y-ventas.svg) |
| <a id="uc-03"></a> UC-03 | Existencias, preparación, despacho y entrega. | [UC-03 editable](casos-de-uso/UC-03-inventario-y-entregas.puml) | [SVG](casos-de-uso/UC-03-inventario-y-entregas.svg) |
| <a id="uc-04"></a> UC-04 | Gestión comercial, proyecciones y mensajería. | [UC-04 editable](casos-de-uso/UC-04-gestion-y-comunicaciones.puml) | [SVG](casos-de-uso/UC-04-gestion-y-comunicaciones.svg) |

## Clases de dominio

| Modelo | Propósito | Fuente | Render |
| --- | --- | --- | --- |
| <a id="cl-01"></a> CL-01 | Cuenta, sesión, desafío y alta. | [CL-01 editable](clases/CL-01-identidad.puml) | [SVG](clases/CL-01-identidad.svg) |
| <a id="cl-02"></a> CL-02 | Producto, variante, marca y categoría. | [CL-02 editable](clases/CL-02-catalogo.puml) | [SVG](clases/CL-02-catalogo.svg) |
| <a id="m-03"></a> M-03 | Existencias, reservas, movimientos y revisión. | [M-03 editable](clases/M-03-inventario.puml) | [SVG](clases/M-03-inventario.svg) |
| <a id="cl-04"></a> CL-04 | Vigencia, alcance y derecho de cupón. | [CL-04 editable](clases/CL-04-precios-y-promociones.puml) | [SVG](clases/CL-04-precios-y-promociones.svg) |
| <a id="cl-05"></a> CL-05 | Orden, snapshot de línea e intención idempotente. | [CL-05 editable](clases/CL-05-pedidos.puml) | [SVG](clases/CL-05-pedidos.svg) |
| <a id="cl-06"></a> CL-06 | Envío, transición, repartidor y ubicación. | [CL-06 editable](clases/CL-06-logistica.puml) | [SVG](clases/CL-06-logistica.svg) |
| <a id="cl-07"></a> CL-07 | Perfil, compra proyectada y destinatario. | [CL-07 editable](clases/CL-07-crm.puml) | [SVG](clases/CL-07-crm.svg) |
| <a id="cl-08"></a> CL-08 | Entregas de cupón y de alta, resultados y proveedor. | [CL-08 editable](clases/CL-08-notificaciones.puml) | [SVG](clases/CL-08-notificaciones.svg) |
| <a id="cl-09"></a> CL-09 | Proyecciones para reportes y reconciliación. | [CL-09 editable](clases/CL-09-analitica.puml) | [SVG](clases/CL-09-analitica.svg) |
| <a id="cl-10"></a> CL-10 | Consumidores, actualización de stock y conexión operativa. | [CL-10 editable](clases/CL-10-tiempo-real.puml) | [SVG](clases/CL-10-tiempo-real.svg) |

## Secuencias

| Modelo | Propósito | Fuente | Render |
| --- | --- | --- | --- |
| <a id="seq-01"></a> SEQ-01 | Checkout, cotización, cupón y confirmación. | [SEQ-01 editable](secuencia/SEQ-01-compra-online.puml) | [SVG](secuencia/SEQ-01-compra-online.svg) |
| <a id="seq-02"></a> SEQ-02 | Venta de caja y tratamiento del canal PHYSICAL. | [SEQ-02 editable](secuencia/SEQ-02-venta-fisica.puml) | [SVG](secuencia/SEQ-02-venta-fisica.svg) |
| <a id="seq-03"></a> SEQ-03 | Última unidad, reserva, movimiento y expiración. | [SEQ-03 editable](secuencia/SEQ-03-reserva-y-stock.puml) | [SVG](secuencia/SEQ-03-reserva-y-stock.svg) |
| <a id="seq-04"></a> SEQ-04 | Proyección online, asignación y guardias de despacho. | [SEQ-04 editable](secuencia/SEQ-04-preparacion-y-despacho.puml) | [SVG](secuencia/SEQ-04-preparacion-y-despacho.svg) |
| <a id="seq-05"></a> SEQ-05 | Ubicación, entrega y lectura propia. | [SEQ-05 editable](secuencia/SEQ-05-seguimiento-y-entrega.puml) | [SVG](secuencia/SEQ-05-seguimiento-y-entrega.svg) |
| <a id="seq-06"></a> SEQ-06 | Outbox, broker, consumo, ACK y DLQ. | [SEQ-06 editable](secuencia/SEQ-06-inventory-rabbitmq-realtime.puml) | [SVG](secuencia/SEQ-06-inventory-rabbitmq-realtime.svg) |
| <a id="reu-01"></a> REU-01 | Consulta con Redis y PostgreSQL, figura 8 de la memoria. | [REU-01 editable](secuencia/REU-01-catalogo-cache.puml) | [SVG](secuencia/REU-01-catalogo-cache.svg) |
| <a id="reu-02"></a> REU-02 | Promoción y precio histórico, figura 9 de la memoria. | [REU-02 editable](secuencia/REU-02-promocion-programada.puml) | [SVG](secuencia/REU-02-promocion-programada.svg) |

## Actividades

| Modelo | Propósito | Fuente | Render |
| --- | --- | --- | --- |
| <a id="act-01"></a> ACT-01 | Decisiones del recorrido de preparación y reparto. | [ACT-01 editable](actividades/ACT-01-pick-pack.puml) | [SVG](actividades/ACT-01-pick-pack.svg) |
| <a id="act-02"></a> ACT-02 | Decisiones de confirmación de ventas e inventario. | [ACT-02 editable](actividades/ACT-02-venta-y-stock.puml) | [SVG](actividades/ACT-02-venta-y-stock.svg) |
| <a id="act-03"></a> ACT-03 | Confirmación, filtrado y tratamiento de errores de eventos. | [ACT-03 editable](actividades/ACT-03-cambio-stock-realtime.puml) | [SVG](actividades/ACT-03-cambio-stock-realtime.svg) |

## Estados

| Modelo | Propósito | Fuente | Render |
| --- | --- | --- | --- |
| <a id="m-01"></a> M-01 | Estados del envío, transiciones, guardias y efectos. | [M-01 editable](estados/M-01-pick-pack.puml) | [SVG](estados/M-01-pick-pack.svg) |

## Componentes y comunicación

| Modelo | Propósito | Fuente | Render |
| --- | --- | --- | --- |
| <a id="arq-01"></a> ARQ-01 | Web, Gateway y diez microservicios NestJS. | [ARQ-01 editable](componentes/ARQ-01-componentes.puml) | [SVG](componentes/ARQ-01-componentes.svg) |
| <a id="arq-02"></a> ARQ-02 | Dependencias HTTP punto a punto entre microservicios. | [ARQ-02 editable](componentes/ARQ-02-comunicacion-http.puml) | [SVG](componentes/ARQ-02-comunicacion-http.svg) |

## Despliegue

| Modelo | Propósito | Fuente | Render |
| --- | --- | --- | --- |
| <a id="dep-01"></a> DEP-01 | Contenedores, redes, persistencia y overlay SMTP. | [DEP-01 editable](despliegue/DEP-01-docker-compose.puml) | [SVG](despliegue/DEP-01-docker-compose.svg) |

## Datos PostgreSQL

| Modelo | Propósito | Fuente | Render |
| --- | --- | --- | --- |
| <a id="er-01"></a> ER-01 | Identidad, sesión y alta. | [ER-01 editable](datos/ER-01-auth.puml) | [SVG](datos/ER-01-auth.svg) |
| <a id="er-02"></a> ER-02 | Productos, taxonomía, variantes y metadatos. | [ER-02 editable](datos/ER-02-catalog.puml) | [SVG](datos/ER-02-catalog.svg) |
| <a id="er-03"></a> ER-03 | Stock, reservas, movimientos, auditoría y outbox. | [ER-03 editable](datos/ER-03-inventory.puml) | [SVG](datos/ER-03-inventory.svg) |
| <a id="er-04"></a> ER-04 | Promociones, alcances y cupones. | [ER-04 editable](datos/ER-04-pricing.puml) | [SVG](datos/ER-04-pricing.svg) |
| <a id="er-05"></a> ER-05 | Pedidos, líneas, idempotencia, auditoría y outbox. | [ER-05 editable](datos/ER-05-orders.puml) | [SVG](datos/ER-05-orders.svg) |
| <a id="er-06"></a> ER-06 | Envíos, seguimiento y proyección. | [ER-06 editable](datos/ER-06-logistics.puml) | [SVG](datos/ER-06-logistics.svg) |
| <a id="er-07"></a> ER-07 | Historial, campañas y destinatarios. | [ER-07 editable](datos/ER-07-crm.puml) | [SVG](datos/ER-07-crm.svg) |
| <a id="er-08"></a> ER-08 | Entregas y eventos de cupón y alta. | [ER-08 editable](datos/ER-08-notification.puml) | [SVG](datos/ER-08-notification.svg) |
| <a id="er-09"></a> ER-09 | Ventas e inventario proyectados. | [ER-09 editable](datos/ER-09-analytics.puml) | [SVG](datos/ER-09-analytics.svg) |

## Eventos

| Modelo | Propósito | Fuente | Render |
| --- | --- | --- | --- |
| <a id="evt-01"></a> EVT-01 | Publicación AMQP y suscripciones entre dominios. | [EVT-01 editable](eventos/EVT-01-arquitectura-de-eventos.puml) | [SVG](eventos/EVT-01-arquitectura-de-eventos.svg) |
| <a id="m-05"></a> M-05 | Ruta exacta desde el outbox a Socket.IO y DLQ. | [M-05 editable](eventos/M-05-binding-stock-realtime.puml) | [SVG](eventos/M-05-binding-stock-realtime.svg) |

