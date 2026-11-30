# Estado del proyecto

**Actualización** 30 de noviembre de 2026, Ciudad de México.

**F00–F15 documentadas. Certificación remota aprobada para `652828a58ecb65ae5a972205dad1b18832dbe939`. Calidad técnica BLOQUEADO POR FALTA DE EVIDENCIA por RNF-09 y RNF-10 parciales. Preparación académica LISTO CON OBSERVACIONES. Aprobación humana PENDIENTE.** [Cierre remoto](#cierre-documental-de-certificación-remota-f15)

**Rama de Fase 08** `feature/mdd-fase-08-validacion-v1`, desde `5c65a41f3ac7e6525b5f5a77033e2007c44a9d28`. El árbol de pruebas inicial fue `3a2de582e9b75ec855f4427e72d8bf1128b9bc04`. El árbol corregido para empaquetado es `f2c576d69df7752fe175dbeb5cd6c1995d6563fe`.

**Punto de control MDD** `92363556142b55f23d6c2f8afbfda8cc32b0ca8e` fija el árbol corregido de F08. El archivo documental de esa corrida es `3a84b99be8281b49911a5fbc47842ceb00521ddb`.

**Rama de mantenimiento de F08-B** `maintenance/mdd-fase-08b-cierre`, revisión evaluada `33afcb6c275a9d9f88ca30ebbc2090575058d413`, árbol `9a954a634c5e92c7a3c478154c19a636d89379e0`. Las correcciones de interfaz, pruebas y dependencias tienen commits independientes. [Ejecuciones](evidencias/v1/cierre-08b/ejecuciones.json).

**Rama de mantenimiento de F08-C** `maintenance/mdd-fase-08c-concurrencia`, revisión funcional `6ef0b35b661edf74b1cd680c79945353890cba2f`, árbol `1345a9df168f24b43b316b7cb694c40f8d876802`. La regresión anterior al cambio mostró 6/7 unidades y un mensaje sin ACK. La misma prueba aprobó 3/3 después de la corrección. [Expediente](evidencias/v1/cierre-08c/README.md#reanudación-con-el-motor-recuperado).

El gate completo de F08-C obtuvo 13/13 en la reconfirmación, con los pasos 12 y 13 aprobados en orden. El primer gate obtuvo 12/13 por la latencia del tablero. Ambos resultados conservan su evidencia. [Comparación](evidencias/v1/cierre-08c/reanudacion/contraste-gate.json).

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

F07 aprobó 91 pruebas MDD, las suites de ambos servicios y el control comparativo de reintentos. Los tres pilotos están integrados. [Expediente F07](evidencias/f07/README.md).

F08 aprobó 472 pruebas locales, los builds de los once paquetes y 14/14 pasos de certificación aislada tras corregir el contexto Docker web. El gate registró 15/15 casos de Playwright y 1.080/1.080 solicitudes durante 30 minutos. En esa corrida, la auditoría de dependencias de CI falló con los mismos conteos en V0 y V1. Ambas revisiones confirmaron la entrega real y reprodujeron el mismo fallo del mensaje de acuse en la serie Playwright adicional. Los dos casos omitidos aprobaron por separado. [Informe histórico](VALIDACION_V1.md) · [Matriz V0/V1](evidencias/v1/MATRIZ_V0_V1.md).

F08-B corrigió la auditoría obligatoria de producción, que pasó de 0/11 en V0 y el punto de control a 11/11 en mantenimiento. Las 472 pruebas locales, las verificaciones de 11 paquetes y las 12 imágenes aprobaron en mantenimiento. La interfaz conserva el acuse tras completar la última entrega activa. [Cierre y evidencias](evidencias/v1/cierre-08b/README.md).

La serie `principal` aprobó 7/7 y PostgreSQL confirmó la entrega. Dos corridas completas del gate sin estabilidad llegaron al paso 12, donde un mensaje de cancelación quedó sin confirmar y el inventario no se restituyó. El consumidor idéntico de V0 reproduce la condición de carrera en un canal simulado. Los 15 casos del gate aprobaron entre las ejecuciones completas y la dirigida. [Evidencia del bloqueo](VALIDACION_V1.md#incidencia-de-integración-y-contraste).

La [ventana de concurrencia de Pick & Pack](evidencias/f05/DIAGNOSTICO_HTTP_409.md#clasificación-y-puerta-de-integración) queda documentada para tratamiento independiente. RNF-09 conserva la aprobación de metas, retención y recuperación coordinada pendientes. RNF-10 requiere la comparación completa V0/V1/V2.

## Referencias de trabajo

[Modelado UML](MODELADO_UML.md) · [Bitácora](BITACORA.md) · [Prompts](PROMPTS.md) · [Decisiones](DECISIONES.md) · [Trazabilidad](MATRIZ_TRAZABILIDAD.md) · [Cumplimiento](MATRIZ_CUMPLIMIENTO.md)

## Fase 09 · Testing formal

**Rama local** feature/mdd-fase-09-testing, desde 2bc83a3 con el contenido funcional de 6ef0b35 verificado en fbd932c. **Resultado de campaña** 53 casos formales, 35 aprobados, 2 fallidos, 9 bloqueados y 7 no ejecutados. Las suites locales con lockfiles fijados aprobaron 475/475. Los dos resultados negativos conservan su reproducción, alcance y clasificación. Se prepararon once perfiles. [Plan](pruebas/PLAN_PRUEBAS.md) · [Catálogo](pruebas/CATALOGO_CASOS_PRUEBA.md) · [Defectos](pruebas/REGISTRO_DEFECTOS.md) · [Informe del agente](pruebas/INFORME_AGENTE_TESTER.md)

La validación técnica de V1 conserva su revisión y evidencia. La ventana de concurrencia de Pick & Pack permanece abierta. RNF-09 conserva metas, retención y recuperación coordinada pendientes. RNF-10 conserva la comparación V0/V1/V2. La campaña de simulación F10 está preparada y pendiente de autorización. [Cobertura formal](MATRIZ_TRAZABILIDAD.md#cobertura-formal--fase-09)

## Fase 10 · Simulación de usuarios

Rama local `feature/mdd-fase-10-simulacion-usuarios`, desde `5b38469`. La campaña validó los 11 perfiles con 8 casos Playwright únicos y 5 controles Chromium del oráculo de cookies. La corrección de F09-QA-A01 se registró por separado en `8f1d44b`. Los tres pilotos se observaron en recorridos reales sobre el código de `6ef0b35`. F09-CRM-01, la ventana de Pick & Pack, RNF-09 y RNF-10 conservan sus pendientes. El cierre de F10 dejó preparada la evidencia para F11. [Informe](pruebas/SIMULACION_USUARIOS.md)

## Fase 11 · Refactorización controlada

Rama local `feature/mdd-fase-11-refactorizacion` desde `c47d84fd828f8c4831e02a33a0fcad16fcce74c8`, árbol `8337ea676ffbd4eba5704269fb092d3d160d04e9`. V2 candidata `8495031c2620f4800839f443d1347218b335cce1`, árbol `6d4c2eae538c98ee1b4f11719f6ba322d2621b71`. El delta funcional extrae los mapeos de respuestas de Logistics. Cada versión aprobó 41 pruebas de Logistics, 18 de contratos, 91 MDD y dos casos Chromium. PostgreSQL, RabbitMQ y los tres pilotos se comprobaron en un Compose desechable. Coincidieron 219 valores en el contraste dirigido.

F12 conserva la comparación integral V0/V1/V2, incluido RNF-10. F09-CRM-01, la ventana de concurrencia del tablero y las mediciones de RNF-09 siguen abiertos. [Informe](refactorizacion/INFORME_REFACTORIZACION.md) · [Evidencias](evidencias/f11/README.md)

## Fase 12 · Regresión cruzada

Rama `feature/mdd-fase-12-regresion` desde `978bc7d`. V2 `8495031c2620f4800839f443d1347218b335cce1` aprobó 481/481 casos y los 13 pasos del gate. V0, V1 y V2 aprobaron los seis recorridos comunes. Coincidieron los 233 valores entre V1 y V2. El acuse es la diferencia observada frente a V0 y la restitución corregida quedó confirmada en el gate V2. Se conservaron los tres pilotos. La comparación visual incluye las diez escenas comunes y límites explícitos. F09-CRM-01, la ventana de Pick & Pack y los límites RNF-09/RNF-10 siguen registrados. F13 conserva su autorización separada. [Informe](RESULTADOS_REGRESION.md) · [Matriz](evidencias/f12/MATRIZ_DIFERENCIAL.md)

## Fase 13 · Quality Gate

Rama `feature/mdd-fase-13-quality-gate` desde el cierre F12 `de7165d`. Los controles evaluados están en `ee851df7133d7c717ac5b74aa93757553e9f910c`. Se integraron la verificación MDD y la agregación de jobs a CI. La comprobación local conserva los tres pilotos, los artefactos canónicos y los insumos funcionales de V2. La configuración remota queda pendiente de ejecución. F13 concluyó con acta y matriz. F09-CRM-01 bloquea un dictamen favorable y la ventana de Pick & Pack permanece abierta. El siguiente insumo documental es el expediente F13. [Quality Gate](QUALITY_GATE.md) · [Matriz](MATRIZ_CONTROL_CALIDAD.md) · [Evidencias](evidencias/f13/README.md).

## Fase 13-B · Mantenimiento CRM

Rama `maintenance/mdd-fase-13b-crm` desde `2916b7a`. La revisión verificada `ffd26879e973895bc480cbf255905131827c5b8a`, árbol `9f3432e4aaa6d5d5f1d1677ee6aa8ea02c0efb42`, corrige F09-CRM-01 con regresiones estándar en CRM y web. Los tres pilotos y sus evidencias siguen aplicables. La certificación conjunta, ejecución remota y acreditación completa de RNF-09 y RNF-10 siguen pendientes. Pick & Pack conserva el riesgo interactivo. Aprobación humana pendiente. [Expediente](evidencias/f13/cierre-13b/README.md) · [Matriz de reevaluación](MATRIZ_CONTROL_CALIDAD.md#reevaluación-f13-b).

## Fase 14 · Documentación académica final

Rama local `feature/mdd-fase-14-documentacion` desde `0fc406b`. Se consolidaron el [informe](INFORME_FINAL.md), la [guía de demostración](GUIA_DEMOSTRACION.md), el [índice](INDICE_EVIDENCIAS.md), el [README](../../README.md#proyecto-académico-de-desarrollo-basado-en-modelos) y la [revisión de publicación](REVISION_PUBLICACION.md). El código funcional, CI, contratos, modelos, dependencias y artefactos generados mantienen identidad con la base de F14. [Bitácora](BITACORA.md#ejecución-mdd-14-01)

La [entrada de auditoría](ENTRADA_AUDITORIA_F15.md) identifica revisiones, criterios y discrepancias para F15. Permanecen pendientes la certificación integrada de mantenimiento, GitHub Actions remoto y los pendientes RNF-09/RNF-10. La carrera del tablero y los hallazgos de desarrollo siguen registrados. [Acta vigente](ACTA_CONTROL_CALIDAD.md#reevaluación-f13-b)

## Fase 15 · Cierre de auditoría independiente

30 de noviembre de 2026. Auditoría local desde `58c6897`, con código de mantenimiento `ffd2687`. F00–F15 tienen expediente. F14 conserva una observación sobre la demostración integral desde una copia limpia. Diez criterios académicos cumplidos y dos parciales (AC-10, AC-12). Académico **LISTO CON OBSERVACIONES**, producto **BLOQUEADO POR FALTA DE EVIDENCIA**, publicación **LISTO CON CONDICIONES**, aprobación humana **PENDIENTE**. Se requieren certificación integrada de esta revisión, CI remoto, acreditación RNF y decisión de privacidad conforme al uso previsto. [Auditoría final](AUDITORIA_FINAL.md)

## Cierre documental de certificación remota F15

GitHub Actions `46386192113` certificó `652828a58ecb65ae5a972205dad1b18832dbe939` en `entrega/mdd-f15-publica`. Resultado **success**, 14/14 jobs y 14/14 controles. El artefacto `15363743808` acredita 30 minutos de estabilidad de lectura, 1.080 HTTP 200, cero errores y p95 30 ms. F15-01 y F15-02 quedan resueltos en la distribución. El cierre documental se incorpora como hijo directo del SHA certificado. [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md)

AC-01 a AC-09 y AC-11 están cumplidos en sus alcances. AC-10 sigue parcial por aprobación humana pendiente y controles obligatorios abiertos. AC-12 sigue parcial por el ensayo integral de instalación y demostración desde una copia limpia. La publicación documental saneada está autorizada para la rama pública de entrega. Continúan las limitaciones de RNF-09 y RNF-10, la ventana de Pick & Pack y el seguimiento de herramientas de desarrollo. [Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) · [Matriz académica](MATRIZ_CUMPLIMIENTO.md#cierre-documental-de-certificación-remota-f15)
