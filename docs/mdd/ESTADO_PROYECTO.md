# Estado del proyecto

**Actualización** 28 de noviembre de 2026, Ciudad de México.

**Fases 00–07 cerradas. Fases 08–15 pendientes.** F07 integró RF-13 y verificó el [recorrido hasta Socket.IO](PILOTO_M05_RABBITMQ_REALTIME.md).

**Rama de Fase 07** `feature/mdd-fase-07-rabbitmq-realtime`, desde `d8083ea`.

**Rama de Fase 06** `feature/mdd-fase-06-inventory`, desde el punto de control local de F05 `e5b6e2b`.

**Rama de Fase 05** `feature/mdd-fase-05-pick-pack`, desde el punto de control local de F04 `8e31fdc`.

**Rama de Fase 04** `feature/mdd-fase-04-generadores`, desde el punto de control local de F03 `0ba49d9`.

**Rama de Fase 03** `feature/mdd-fase-03-arquitectura`, creada desde el punto de control local de F02 `7d772a9`.

**Rama de Fase 02** `feature/mdd-fase-02-modelado`, desde `feature/desarrollo-basado-en-modelos` en `0604c20`.

## Identidad de V0

| Campo | Valor |
| --- | --- |
| Commit original | `fc297e3c514cd2f0134bfc637f2a018aa6565f75` |
| Árbol Git | `abf1f8b5b6d6940bf5f6999b59a99a5a15783437` |
| Referencia al iniciar | `main` en el directorio de trabajo existente |
| Alcance de V0 | Snapshot de archivos versionados del commit. |
| Insumo local preexistente | [AUDITORIA_TECNICA.md](../../AUDITORIA_TECNICA.md), fuera del árbol de V0. SHA-256 `68063803a06c36b58b6cf1b7cce2d97a6f7bee6036234a12608913a25c13d443`. |

Identidad comprobada en Fase 00 y cotejada contra los 829 blobs de la copia exacta en Fase 01. V0 puede consultarse por su SHA con independencia de dónde apunte cada rama.

## Alcance y estado

| Modelo | Requisito fuente | Fase de integración | Estado |
| --- | --- | --- | --- |
| M-01 · Pick & Pack en Logistics | RF-14 | 05 | Política generada conectada en `ShipmentsService.changeStatus`. Paridad de los escenarios dirigidos y mutación HTTP verificadas en F05. |
| M-03 · Estructura de Inventory | RF-10 | 06 | Cálculo, predicado y límites generados integrados en Inventory. Matriz SQL, escenarios reales y mutación verificados en F06. |
| M-05 · Inventory → RabbitMQ → Realtime | RF-13 | 07 | Contrato y binding en los adaptadores reales. Entrega, DLQ, despliegues mixtos y mutación verificados en F07. |

Fase 01 estableció la [línea base de regresión](evidencias/v0/README.md) con 364/364 pruebas web y de servicios, lint, tipos, compilación y seis validaciones Compose. El gate aislado aprobó 14/14 pasos, incluidos 15 casos de Playwright y 30 minutos de estabilidad con 1,080 solicitudes y cero errores. Son resultados registrados en Fase 01, separados de la [auditoría histórica](../../AUDITORIA_TECNICA.md#11-resultados-de-verificaciones-ejecutadas).

La [suite adicional `principal`](evidencias/v0/README.md#suite-playwright-principal) reprodujo HTTP 409 donde Pick & Pack esperaba 200. Cada ejecución registró tres casos aprobados, uno fallido y tres sin ejecutar debido al modo serial. Esta diferencia queda en la referencia de regresión de V0. Se preservó el entorno principal y los cambios de coordinación quedan locales. El [plan maestro](PLAN_MAESTRO.md#fases-y-entregables) conserva el alcance de las fases posteriores.

Fase 02 entregó [41 diagramas editables y sus SVG](../../models/uml/README.md), las tres fichas de piloto y la [trazabilidad documental](MATRIZ_TRAZABILIDAD.md#modelos-de-la-fase-02). Se conservó el HTTP 409 de la suite adicional como discrepancia de V0. F03 documentó tres pares completos PIM/PSM, cuatro módulos TypeScript previstos y los cinco comandos de infraestructura. F04 materializó los modelos y módulos, verificó los cinco comandos, aprobó 89/89 pruebas MDD y comprobó determinismo y deriva. Ese punto de control conserva los adaptadores de V0. [Evidencia F04](evidencias/f04/37b47e363a2142b6eec9e88261beeec88fb6cf2a/resultado.json)

F05 confirmó `SHIPMENT_VERSION_CONFLICT` por una versión anterior a la asignación y sincronizó el caso histórico. Logistics aprobó 35/35 pruebas antes y después. Los dos casos dirigidos de Compose y Playwright conservaron los resultados persistidos. La mutación de PP-T02 cambió la respuesta HTTP en el servicio real. [Expediente F05](evidencias/f05/README.md)

F06 aprobó 13/13 pruebas de Inventory y 7/7 casos reales antes y después. La matriz diferencial SQL y TypeScript coincidió en sus siete filas. La mutación temporal de INV-04 cambió el evento de bajo stock observado en el outbox real. [Expediente F06](evidencias/f06/README.md)

F07 aprobó 91 pruebas MDD, las suites de ambos servicios y el control comparativo de reintentos. Los tres pilotos están integrados. F08 queda pendiente de autorización para validar V1 de forma integral. [Expediente F07](evidencias/f07/README.md) La [ventana de concurrencia del tablero de Pick & Pack](evidencias/f05/DIAGNOSTICO_HTTP_409.md#clasificación-y-puerta-de-integración) queda documentada para tratamiento independiente. RNF-09 sigue sujeto a aprobación y medición. RNF-10 requiere la comparación completa V0/V1/V2.

## Referencias de trabajo

[Modelado UML](MODELADO_UML.md) · [Bitácora](BITACORA.md) · [Prompts](PROMPTS.md) · [Decisiones](DECISIONES.md) · [Trazabilidad](MATRIZ_TRAZABILIDAD.md) · [Cumplimiento](MATRIZ_CUMPLIMIENTO.md)
