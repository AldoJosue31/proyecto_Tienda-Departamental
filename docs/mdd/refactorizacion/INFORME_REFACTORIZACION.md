# Refactorización controlada de respuestas de Logistics · Fase 11

## 1. Objetivo

Separar la conversión de datos de Logistics de la orquestación de envíos y comprobar que se conservan la forma de las respuestas, la privacidad por rol y los efectos de las operaciones. La comparación se limita al alcance de F11.

## 2. Selección

La [auditoría](../../../AUDITORIA_TECNICA.md#15-candidatos-para-refactorización) propuso desacoplar la política y persistencia de Logistics, aislar cálculos de Pricing y extraer mapeos de Inventory. La política de Logistics ya se extrajo como parte de M-01 en F05. La mezcla pendiente está en la representación de envíos, transiciones y seguimiento. Se aplica ahí la técnica propuesta para Inventory.

| Opción evaluada | Beneficio | Riesgo y verificación | Decisión |
| --- | --- | --- | --- |
| Respuestas de Logistics | Separar conversiones de orquestación y definir una vez cuándo existe ubicación. | Riesgo acotado a forma HTTP y datos entregados al outbox. Hay pruebas por rol, transiciones, entrega, persistencia y uso de ubicación desde la UI. Reversión en un commit. | Elegida |
| Descuento y ordenación en Pricing | Aislar cálculo monetario. | Tiene más combinaciones de prioridad, redondeo, fechas y consumidores. | Diferida |
| Mapeos de Inventory | Reducir la mezcla de filas, stock, consultas y eventos. | La frontera alcanza dos pilotos y tiene mayor impacto potencial sobre cálculos, contratos y publicación. | Diferida |

## 3. Diagnóstico estructural

`ShipmentsService` combina orquestación, validación de comandos, consultas, efectos de transacción, armado de eventos y conversiones de salida. Se acopla a `DatabaseService`, `LogisticsOutboxService`, `LogisticsDirectoryService` y `evaluateChangeStatus`. Además conoce la representación de filas de PostgreSQL, la conversión ISO y numérica, el filtro de artículos heredados y la presentación del historial por rol. Cada uno de `tracking`, `courierLocation` y `recordCourierLocation` volvía a comprobar que ambas coordenadas fueran distintas de `null` y la fecha estuviera presente. Cambiar ese criterio obligaba a coordinar tres lugares con distintos resultados al faltar señal.

## 4. Estado anterior

`list`, `assigned` y `detailFromShipment` mapeaban filas en métodos privados. `detail` controla lectura por identidad antes de componer la respuesta. `changeStatus` y `assignTracking` persisten con bloqueo y versión y consultan el detalle después de la transacción. `recordCourierLocation` usa la respuesta del `UPDATE` o la ubicación previa, encola solo en el caso actualizado y devuelve la ubicación dentro de la misma transacción. `courierLocation` y `tracking` usan lectura directa. El tablero, Reparto y los pedidos del cliente consumen las representaciones existentes mediante sus adaptadores HTTP.

## 5. Técnicas aplicadas

Extracción de módulo y funciones de mapeo, centralización del predicado repetido y reutilización de la construcción de la respuesta de ubicación. Los tipos de filas acompañan al mapeo. Las funciones de conversión no requieren instanciar Nest, el servicio, el directorio ni el outbox.

## 6. Diseño resultante

El servicio controla permisos, consulta, orden de evaluación y efectos. El módulo convierte filas y representa la ausencia de ubicación con `null`. El llamador decide si devuelve un detalle sin señal o un error con el mismo código anterior. La frescura admite un instante dado y la composición de tracking usa el reloj en el mismo punto que V1. El servicio conserva la exportación histórica de `trackingFreshness`.

## 7. Archivos refactorizados

- [`shipments.service.ts`](../../../services/logistics-service/src/shipments/shipments.service.ts). Delega mapeos y usa la respuesta de ubicación. Conserva consultas, API, política M-01 y efectos.
- [`shipments.mapping.ts`](../../../services/logistics-service/src/shipments/shipments.mapping.ts). Contiene las formas de fila, los mapeos de envío, historial, ubicación y seguimiento, y las conversiones compartidas de fechas.

La [caracterización de respuestas](../../../services/logistics-service/test/shipment-response-characterization.test.ts) y los auxiliares de evidencia se registran aparte de la implementación.

## 8. Fragmentos y 9. Estructura comparada

```ts
// V1 · lectura y comprobación de presencia en el servicio
if (!courier || courier.last_latitude === null || courier.last_longitude === null || !courier.last_location_at) throw new ApiException(404, "COURIER_LOCATION_NOT_FOUND", "Ubicación de repartidor no disponible");
return { courierId: courier.id, location: this.publicLocation(courier) };

// V2 · misma frontera de error, datos convertidos por la función compartida
const response = toCourierLocationResponse(courier);
if (!response) throw new ApiException(404, "COURIER_LOCATION_NOT_FOUND", "Ubicación de repartidor no disponible");
return response;
```

```mermaid
flowchart LR
  subgraph V1
    A[ShipmentsService: consultas, efectos y mapeo] --> B[(PostgreSQL)]
    A --> C[Outbox]
  end
  subgraph V2
    D[ShipmentsService: consultas y efectos] --> E[(PostgreSQL)]
    D --> F[Outbox]
    D --> G[Mapeo de filas a contratos]
  end
```

## 10. Invariantes

- Conservación de valores, nulos y campos omitidos, incluidos los canales heredados, las fechas opcionales, las coordenadas cero, el origen `MANUAL` por defecto y el filtro de artículos según su forma.
- Un actor CUSTOMER solo consulta sus envíos. El detalle oculta los actores de historial y omite `tracking`. El detalle operativo conserva las dos identidades, el orden del historial y la distinción entre seguimiento ausente y seguimiento sin ubicación.
- Las consultas, sus parámetros y sus límites de transacción conservan orden, bloqueos, control optimista y comportamiento ante errores. El historial, outbox, proyección, ACK/NACK y cancelación conservan los mismos contratos.
- M-01 sigue resolviendo la decisión con `evaluateChangeStatus`. M-03 conserva reglas, límites, restricciones SQL y operaciones atómicas. M-05 conserva productor, contrato, topología y binding generado. BFF, rutas y código visual conservan sus archivos.

## 11. Mediciones de mantenibilidad

Se inspeccionaron las mismas dos rutas de producción por revisión. El módulo de mapeo aparece al crearse en V2. La [herramienta](../evidencias/f11/medir.cjs) usa TypeScript 5.9.3 y cuenta un punto por cada `if`, ternario, iteración, `case` con prueba, `catch` y operador de cortocircuito `&&`, `||` o `??`. La complejidad ciclomática sintáctica de un método o función es un punto más las decisiones contadas, incluidas las de callbacks contenidos en su cuerpo. La profundidad cuenta estructuras de control anidadas. Los informes conservan el detalle por función. [V1](../evidencias/f11/v1-metricas.json) · [V2](../evidencias/f11/v2-metricas.json)

| Indicador | V1 | V2 | Δ | Método y lectura |
| --- | ---: | ---: | ---: | --- |
| Decisiones en todo el alcance | 100 | 96 | −4 | Suma AST de las dos rutas. Parte de la reducción procede de compartir la comprobación de ubicación. |
| Decisiones en `ShipmentsService` | 100 | 72 | −28 | Suma AST del servicio. Incluye el traslado de mapeos, además de la reducción global. |
| Complejidad ciclomática máxima | 15 | 12 | −3 | Máximo del mismo alcance. Ocurre en `recordCourierLocation`. |
| Complejidad de `courierLocation` / `tracking` | 5 / 8 | 2 / 4 | −3 / −4 | Ramas por función. Los llamadores conservan una política de respuesta más pequeña. |
| Complejidad de `changeStatus` | 4 | 4 | 0 | La decisión M-01 y su orquestación mantienen el mismo flujo. |
| Profundidad de control máxima | 2 | 2 | 0 | Máximo AST. La extracción no reduce este límite. |
| Definiciones del control de presencia | 3 | 1 | −2 | AST cuenta el término `last_latitude === null` de cada repetición. Se cotejaron también longitud, fecha y sus tres puntos de uso. |
| Métodos y funciones con cuerpo | 37 | 39 | +2 | AST. El módulo añade una frontera de llamada para compartir la ubicación y su respuesta. |
| Longitud máxima de función | 33 | 33 | 0 | Líneas fuente entre inicio y fin. |
| Líneas físicas en las dos rutas | 428 | 513 | +85 | Conteo de archivos con `Get-Content`. El servicio baja a 360 y el módulo añade 153. Los objetos y el filtro se expresan en varias líneas. |
| Dependencias de la conversión sobre Nest, DB, outbox y directorio | Obliga a instanciar el servicio para llegar al mapeo privado | Cero imports en ejecución desde esos componentes | Frontera comprobable por imports | Inspección de los dos archivos. Las formas pg y los DTO se importan como tipos, por lo que el módulo es comprobable con datos planos. |

Los operadores de cortocircuito son un indicador sintáctico. El conteo no modela el flujo SQL, asincronía o complejidad cognitiva percibida. Esta fase no produjo una medida cognitiva ni una medición de rendimiento. La lectura del flujo operativo requiere consultar otro archivo para ver el formato de los datos. Compartir la conversión reduce las definiciones que un cambio de presencia debe actualizar y permite revisar esa regla independientemente de PostgreSQL, RabbitMQ y Nest.

## 12. Caracterización sobre V1

Se fijaron los oráculos y la [descripción previa](../evidencias/f11/diseno-previo.md) con la implementación intacta. Se agregaron seis escenarios de caracterización por las entradas públicas del servicio. Comparan el objeto completo de un envío heredado, la redacción de actores para CUSTOMER, coordenada cero y precisión, origen `MANUAL`, frescura en el límite, ausencia de cada campo de ubicación y el evento si el UPDATE gana. Estas pruebas usan dobles de consulta, transacción y outbox. Las pruebas existentes aportan entradas válidas e inválidas, precedencia de guardias, control optimista, estados, errores, efectos y terminales.

## 13. Resultados de V1 y V2

| Verificación | V1 antes de editar | V2 | Frontera |
| --- | --- | --- | --- |
| Logistics completo | 41/41 | 41/41 | 35 casos previos y 6 de forma/privacidad. |
| Pick & Pack dirigido | 17/17 | 17/17 | Subconjunto de Logistics repetido explícitamente. |
| Contratos dirigidos | 18/18 | 18/18 | Seis archivos de Logistics, tracking, entrega, inventario y eventos. |
| `mdd:check` y `mdd:test` | 0 y 91/91 | 0 y 91/91 | Mismas huellas en las siete salidas de `mdd:check`. |
| Lint, typecheck y build | 0 en cada comando | 0 en cada comando | Logistics. |
| Chromium Playwright | 2/2 | 2/2 | Seis perfiles cubiertos por dos casos ya existentes de F10. |
| Observador de integración | 0 | 0 | Cuerpos HTTP, PostgreSQL, RabbitMQ y outbox con confirmación. |

Se usaron los mismos comandos, fixture y aserciones en las dos revisiones. Las bases y el broker se crearon de nuevo para V2. Los cotejos de contenedores en ejecución registran 22 servicios y una sola imagen diferente, la de Logistics. [Comandos V1](../evidencias/f11/v1-local.json) · [Comandos V2](../evidencias/f11/v2-local.json) · [Navegador V1](../evidencias/f11/v1/browser.json) · [Navegador V2](../evidencias/f11/v2/browser.json) · [Docker](../evidencias/f11/docker.json)

| Piloto | Evidencia dirigida |
| --- | --- |
| M-01 | `evaluateChangeStatus` conserva la misma llamada y entradas. Se observó rechazo 409 de la arista, 403 al repartidor ajeno, empaque, despacho y entrega versión 5. PostgreSQL mostró cinco entradas de historial y cuatro eventos de estado confirmados. El detalle de CUSTOMER omitió el seguimiento y ocultó los actores de la transición. |
| M-03 | La venta descontó una unidad con reservas constantes. PostgreSQL y HTTP coincidieron para un artículo bajo stock con disponible 1 y punto 2. Los límites, el umbral inclusivo y las operaciones atómicas conservan su evidencia de MDD y F06. |
| M-05 | RabbitMQ registró el binding exacto de `inventory.stock.changed.v1` a `realtime.inventory-stock.v1`. La venta publicada desde EMPLOYEE produjo `stock.updated` en ADMIN y actualizó de 7 a 6 la celda sin recargar. |

## 14. Equivalencia observada

Coincidieron **219 valores** comparables en seis JSON, incluido el detalle completo operativo y de cliente, historial, payloads registrados, confirmación del outbox y efectos de navegación. Se conservaron las claves y su omisión, los nulos, el orden de arreglos y las referencias iguales. El comparador normaliza exclusivamente UUID, fechas generadas y el sufijo aleatorio del producto/SKU de prueba. [Comparación](../evidencias/f11/equivalencia.json) · [Reproducción](../evidencias/f11/README.md)

La captura de entrega final de V1 y V2 coincide byte por byte, con SHA-256 `89568c7fad659f5022cbde045abd2674efe85e24f6d48048c641b07d52325fd7`. Tablero y Dashboard conservaron los controles y la disposición observados. Sus capturas muestran horas de corrida distintas, un tono de interacción del botón de entrega y una latencia de Socket.IO distinta. Se conservaron las imágenes originales. La comparación visual integral con reloj y estados controlados corresponde a F12. [Entrega V1](../evidencias/f11/v1/perfiles/USR-08/vista.png) · [Entrega V2](../evidencias/f11/v2/perfiles/USR-08/vista.png)

## 15. Riesgos y limitaciones

La extracción alcanza varias respuestas y el valor de ubicación que se entrega al outbox. Una diferencia de omisión, precisión o privacidad rompería el contrato. La caracterización controla bordes de datos heredados, mensajes y roles. La integración dirige el ensayo a los datos sintéticos de F10. La ventana de concurrencia interactiva del tablero, la recuperación distribuida integral, todos los casos de roles y el contraste visual por píxel quedan fuera de esta muestra. Se conserva el respaldo histórico de los pilotos y F08-C, con sus denominadores y revisiones propios.

Siguen abiertos F09-CRM-01, la ventana de Pick & Pack, RNF-09 y RNF-10. F09-QA-A01 corresponde al cambio de pruebas `8f1d44b` de F10. [Registro de defectos](../pruebas/REGISTRO_DEFECTOS.md) · [Objetivos RNF](../ARQUITECTURA_MDD.md#15-riesgos-y-pendientes)

## 16. Estrategia de reversión

Revertir el commit funcional de V2 y reconstruir solo Logistics. El commit de caracterización sigue siendo aplicable a V1. El esquema, las migraciones y la topología usan las mismas definiciones en ambas revisiones, por lo que una reversión no requiere migrar datos ni vaciar colas. Conservar el historial Git y verificar los dos recorridos dirigidos sobre el binario revertido si se aplica la reversión.

## 17. Identificación de V2 y protección del entorno

| Referencia | Commit | Árbol Git |
| --- | --- | --- |
| V1 funcional validada | `6ef0b35b661edf74b1cd680c79945353890cba2f` | `1345a9df168f24b43b316b7cb694c40f8d876802` |
| Base de fase con F09/F10 | `c47d84fd828f8c4831e02a33a0fcad16fcce74c8` | `8337ea676ffbd4eba5704269fb092d3d160d04e9` |
| V2 candidata de F11 | `8495031c2620f4800839f443d1347218b335cce1` | `6d4c2eae538c98ee1b4f11719f6ba322d2621b71` |

La rama local `feature/mdd-fase-11-refactorizacion` registra previamente la caracterización en `3770cac1ffa56f21fce9141810db8ee0e0e86d74`. V2 contiene únicamente los dos archivos de producción de Logistics como delta de su padre. Se cotejaron ambos blobs con los compilados, 36 fragmentos SQL y el bloque de decisión M-01 con V1. La fase conserva el candidato MDD `9236355`, el cierre `2bc83a3`, F09 `5b38469` y la corrección de prueba `8f1d44b`. La base F10 contiene las correcciones de V1 por cherry-pick. Se comprobó equivalencia de contenido productivo por rutas, aunque V1 validada y F10 tienen distinta ascendencia.

El cotejo posterior confirma los mismos 24 contenedores principales con sus marcas de arranque y parada, los 11 volúmenes y las 22 redes del proyecto principal. El total del motor incluye tres redes integradas adicionales. Se retiraron los contenedores, redes, volúmenes y etiquetas temporales de F11. C: registró 34,31 GB iniciales, 29,70 GB en el muestreo mínimo de compilación y 30,67 GB al cierre. La revisión automática rechazó por política el borrado recursivo de la copia desechable. Se retiraron sus dos archivos privados por ruta individual. [Registro de Docker](../evidencias/f11/docker.json)

## 18. Preparación de F12

Usar V0 `fc297e3c514cd2f0134bfc637f2a018aa6565f75`, árbol `abf1f8b5b6d6940bf5f6999b59a99a5a15783437`, V1 validada y la candidata V2 identificada en este informe. Separar del refactor los cambios MDD, el acuse de reparto, la recuperación de cancelación y las actualizaciones de seguridad de F08. Usar `c47d84f` como referencia para el arnés de F10 y registrar por separado cualquier adaptación de pruebas necesaria para una revisión antigua.

Fijar revisiones, imágenes, locks, fixtures, roles, herramientas, reloj, viewport y fuentes. Repetir el gate aplicable, las suites comunes, los T-M de pilotos, la matriz de integración y las escenas comparables, cada una en su entorno aislado. Cotejar API, efectos y capturas en los tres pares de revisiones. Preservar diferencias deliberadas, incidencias históricas y resultados negativos. Fijar el criterio de aceptación visual de RNF-10 y mantener separados los objetivos operativos pendientes de RNF-09. [Protocolo existente](../ARQUITECTURA_MDD.md#rnf-10--equivalencia-entre-revisiones) · [Historial V0/V1](../evidencias/v1/MATRIZ_V0_V1.md)
