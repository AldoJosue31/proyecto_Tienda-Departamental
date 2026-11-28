# Estado del proyecto

**Actualización** 27 de noviembre de 2026, Ciudad de México.  
**Fases 00, 01 y 02** cerradas. **Fases 03–15** pendientes. La Fase 03 requiere solicitud expresa.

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
| M-01 · Pick & Pack en Logistics | RF-14 | 05 | Modelo descriptivo verificado en Fase 02. Formalización y transformación pendientes. |
| M-03 · Estructura de Inventory | RF-10 | 06 | Modelo descriptivo verificado en Fase 02. Formalización y transformación pendientes. |
| M-05 · Inventory → RabbitMQ → Realtime | RF-13 | 07 | Modelo descriptivo verificado en Fase 02. Formalización y transformación pendientes. |

Fase 01 estableció la [línea base de regresión](evidencias/v0/README.md) con 364/364 pruebas web y de servicios, lint, tipos, compilación y seis validaciones Compose. El gate aislado aprobó 14/14 pasos, incluidos 15 casos de Playwright y 30 minutos de estabilidad con 1,080 solicitudes y cero errores. Son resultados registrados en Fase 01, separados de la [auditoría histórica](../../AUDITORIA_TECNICA.md#11-resultados-de-verificaciones-ejecutadas).

La [suite adicional `principal`](evidencias/v0/README.md#suite-playwright-principal) reprodujo HTTP 409 donde Pick & Pack esperaba 200. Cada ejecución registró tres casos aprobados, uno fallido y tres sin ejecutar debido al modo serial. Esta diferencia queda en la referencia de regresión de V0. Se preservó el entorno principal y los cambios de coordinación quedan locales. El [plan maestro](PLAN_MAESTRO.md#fases-y-entregables) conserva el alcance de las fases posteriores.

Fase 02 entregó [41 diagramas editables y sus SVG](../../models/uml/README.md), las tres fichas de piloto y la [trazabilidad documental](MATRIZ_TRAZABILIDAD.md#modelos-de-la-fase-02). Se conservó el HTTP 409 de la suite adicional como discrepancia de V0. La Fase 03 tiene insumos para definir PIM, PSM e invariantes y aún no se ha iniciado.

## Referencias de trabajo

[Modelado UML](MODELADO_UML.md) · [Bitácora](BITACORA.md) · [Prompts](PROMPTS.md) · [Decisiones](DECISIONES.md) · [Trazabilidad](MATRIZ_TRAZABILIDAD.md) · [Cumplimiento](MATRIZ_CUMPLIMIENTO.md)
