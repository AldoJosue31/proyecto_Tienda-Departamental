# Modelado UML de la plataforma departamental

El [catálogo UML](../../models/uml/README.md) entrega 41 diagramas editables, con 39 modelos nuevos y dos secuencias reutilizadas mediante transcripción de la memoria. Cubre actores y casos de uso, conceptos de dominio, datos, interacción y despliegue. La [matriz de trazabilidad](MATRIZ_TRAZABILIDAD.md#modelos-de-la-fase-02) enlaza cada vista con los requisitos y fuentes de la revisión.

## Revisión de partida

Se abrió `feature/mdd-fase-02-modelado` desde `feature/desarrollo-basado-en-modelos` en `0604c20ad27a9c3b999f953e146fee71154f5c62`. El cambio entre este commit y V0 `fc297e3c514cd2f0134bfc637f2a018aa6565f75` se limita a AGENTS, auditoría y `docs/mdd/`. La `main` local apunta a `34ebd81`, 42 commits detrás de `origin/main` según las referencias locales. `origin/main` corresponde al SHA de V0. Las dos referencias se conservaron.

Los entregables de Fases 00 y 01 están versionados en el árbol de entrada. El expediente V0 incluye informe, procedimiento, ejecución registrada, logs y tres capturas. La suite adicional principal conserva el HTTP 409 de Pick & Pack y tres casos omitidos en cada corrida serial. Se verificó por lectura la disponibilidad del expediente y se consultó el estado de Docker. Estas comprobaciones no equivalen a una nueva validación funcional de la línea base.

## Criterios y nivel de evidencia

| Vista | Qué representa | Fuente principal |
| --- | --- | --- |
| Contexto y casos de uso | Objetivos y fronteras de actores. Los perfiles operativos se deducen de responsabilidades, pantallas, roles y asignaciones observados. | [Auditoría](../../AUDITORIA_TECNICA.md), rutas Next, controladores Nest y guardias de sesión. |
| Clases | Conceptos, datos esenciales, responsabilidades y relaciones de dominio. Algunos nombres son vocabulario conceptual en español. | Servicios, tipos y SQL. |
| Entidad-relación | Tablas, tipos, nulabilidad, PK y FK locales a cada PostgreSQL. Las columnas sin FK pueden contener IDs de otros dominios o referencias lógicas. | Directorios de migraciones por servicio. Los SQL contienen restricciones, índices y defaults adicionales no dibujados exhaustivamente. |
| Secuencias, actividades y estados | Colaboraciones de flujos principales, decisiones, efectos y guardias de Pick & Pack. | Servicios, clientes HTTP privados, eventos, BFF y pruebas existentes. |
| Arquitectura y eventos | Fronteras de componente, despliegue Compose, dependencias HTTP y topología AMQP y Socket.IO. | Compose base y overlay universitario, rutas Kong, publicadores y bindings declarados en código. |

Las líneas de negocio y guardias se comprobaron por lectura estática. La organización de actores y algunas clases son abstracciones inferidas. Las propuestas posteriores se limitan a los oráculos y puntos de mapeo descritos en las fichas de pilotos.

## Reutilización de la memoria universitaria

Se revisaron las 11 figuras de la [memoria Word](../Proyecto_Universitario_Tienda_Departamental_Final.docx), mediante texto y medios OOXML, junto con los Mermaid históricos del directorio de documentación situado por encima del repositorio Git. Estos últimos corresponden a un diseño anterior y sirvieron para detectar diferencias de alcance.

| Figuras | Decisión y comprobación |
| --- | --- |
| 1 · Arquitectura | Se conservó su distribución por servicio y propiedad de datos como referencia de ARQ-01 y DEP-01. Se explicitaron los canales, redes y dependencias reales. |
| 2–4 · Datos | Se conservaron conceptos y dominios. Los ER ampliaron las tablas y verificaron relaciones y opcionalidad mediante migraciones. |
| 5 · Casos de uso | Se reutilizaron objetivos de los tres roles y se precisaron los estados de autenticación y los perfiles de operación. |
| 6 · Última unidad | Se incorporó el escenario en SEQ-03, con UPDATE condicional, auditoría, expiración y límites de la transacción. |
| 7 · Caja | Se detalló en SEQ-02, con el canal PHYSICAL y la decisión de Logistics. |
| 8 · Caché y 9 · Promoción | Reutilizadas como REU-01 y REU-02. Se transcribieron a PlantUML manteniendo el recorrido, explicitando la alternativa de caché y precisando la programación como eventual. Catálogo y Pricing corroboran dichos comportamientos. |
| 10 · Reparto | Se descompuso en SEQ-04 y SEQ-05 para conservar por separado las guardias de despacho, la visibilidad de ubicación y la entrega. |
| 11 · Campaña | Se reusó el alcance funcional en UC-04 y EVT-01. El código atribuye a CRM la emisión del derecho en Pricing antes de publicar, y a Notification la consulta de contacto y el correo. La figura agrupa esa atribución de forma diferente. |

## Pilotos preparados como insumos

| Piloto | Modelo principal, ficha y vistas de apoyo | Elementos que podrá formalizar Fase 03 |
| --- | --- | --- |
| M-01 | [Máquina](../../models/uml/estados/M-01-pick-pack.puml), [guardias](../../models/uml/estados/pick-pack.md), ACT-01, SEQ-04/05 y ER-06. | Identidad de transición, rol, asignación, versión, guardias, orden de comprobación y efectos atómicos. |
| M-03 | [Clases](../../models/uml/clases/M-03-inventario.puml), [invariantes](../../models/uml/clases/inventario.md), ER-03, SEQ-03 y ACT-02. | Stock, predicado de reorden, operaciones de reserva, restricciones, idempotencia observable y revisión. |
| M-05 | [Binding](../../models/uml/eventos/M-05-binding-stock-realtime.puml), [contrato](../../models/uml/eventos/inventory-realtime.md), SEQ-06, ACT-03 y EVT-01. | Envelope, carga útil, roles y rutas, clave, exchange, cola, DLQ y filtros de reentrega. |

Las fichas fijan puntos de partida y diferencias de compatibilidad con V0. La Fase 03 se mantiene pendiente para una solicitud separada. Los modelos actuales son descriptivos y versionables.

## Límites y diferencias verificadas

- La suite Playwright adicional de Fase 01 permanece abierta por el HTTP 409 reproducido en Pick & Pack. Se conservan los resultados y referencias existentes.
- Realtime admite ADMIN y EMPLOYEE con identidad activa, y difunde ambos tipos de actualización a las conexiones operativas. La sección histórica de stock y un comentario de Kong restringían su descripción a ADMIN. El Dashboard sigue siendo una entrada ADMIN y su lectura inicial va por HTTP.
- Los bindings inspeccionados no asocian consumidor a `order.created.v1`, `inventory.low-stock.v1`, cambios de estado de promoción ni `shipment.status.changed.v1`. El [mapa](../../models/uml/eventos/mapa-de-eventos.md) representa las suscripciones observadas. El indicador de mínimos deriva de saldo y umbral.
- RNF-09 y RNF-10 quedan abiertos. La conformidad integral asociada a RNF-07 conserva su limitación previa. Un SVG válido acredita el formato del modelo, no un recorrido de negocio ni su equivalencia tras generar código.

## Reproducción del render

PlantUML 1.2025.4 con Java y Graphviz 2.44.1 para los archivos PlantUML. Mermaid CLI 11.12.0 con Chrome para el contexto. Los dos renderizadores se ejecutaron desde herramientas temporales de esta fase, fuera del proyecto y de sus dependencias. Ejemplo desde la raíz del repositorio con los binarios disponibles.

```powershell
$diagramas = (Get-ChildItem models/uml -Recurse -Filter '*.puml').FullName
java -jar $jarPlantUml -charset UTF-8 -checkonly $diagramas
java -jar $jarPlantUml -charset UTF-8 -tsvg $diagramas
mmdc -p $configPuppeteer -i models/uml/contexto/CTX-01-sistema.mmd -o models/uml/contexto/CTX-01-sistema.svg
```

Véase la [bitácora](BITACORA.md#ejecución-mdd-02-01) para resultados de sintaxis, render y revisión.
