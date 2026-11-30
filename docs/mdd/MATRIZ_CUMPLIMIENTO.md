# Matriz de cumplimiento académico

El seguimiento parte del [encargo de auditoría](PROMPTS.md#p-aud-01--auditoría-técnica-original), la [evaluación previa](../../AUDITORIA_TECNICA.md#17-matriz-de-cumplimiento-académico) y las ejecuciones de [V0](evidencias/v0/README.md) y [V1](VALIDACION_V1.md). Las secciones de cada fase actualizan ese estado de partida. **Parcial** indica evidencia con un requisito académico abierto. **Pendiente** indica que falta la demostración solicitada. El cierre exige evidencia identificada por revisión y ligada a la fase.

| ID | Requisito académico | Estado y evidencia de partida | Entrega pendiente y criterio de cierre | Fases | Herramienta prevista | Complejidad / prioridad |
| --- | --- | --- | --- | --- | --- | --- |
| AC-01 | Desarrollo basado en modelos | Parcial. [F02](MODELADO_UML.md) entrega fuentes UML editables. [F04](INFRAESTRUCTURA_MDD.md) verifica los metamodelos y [F05](PILOTO_M01_PICK_PACK.md) conecta M-01 al flujo real. [F06 integra M-03](PILOTO_M03_INVENTORY.md) y verifica su equivalencia con PostgreSQL. [F07](PILOTO_M05_RABBITMQ_REALTIME.md) verifica el tercer enlace hasta el socket. | Validación conjunta de V1 en F08. | 02–08 | UML, esquemas, validadores | Media / Alta |
| AC-02 | Transformar modelos funcionales, estructurales y arquitectónicos en código | Parcial. Los tres M2M y tres M2T generan tres PSM y cuatro archivos TS. [F04 verificó las tres mutaciones](evidencias/f04/37b47e363a2142b6eec9e88261beeec88fb6cf2a/resultado.json). [F05 comprobó la mutación de M-01 sobre HTTP y persistencia](evidencias/f05/resultado.json). [F06 verificó la mutación de M-03 en Inventory real](evidencias/f06/resultado.json). [F07](evidencias/f07/mutated.json) verifica la cola y DLQ derivadas con RabbitMQ real. | Verificar la versión integrada en F08. | 03–08 | Node, TypeScript, pruebas de contrato | Alta / Alta |
| AC-03 | Automatizar mediante agentes de IA | Parcial. [Reglas](../../AGENTS.md) y [roles](PLAN_MAESTRO.md#roles-y-coordinación-de-ia), con la implementación de [F04 por el agente principal](BITACORA.md#ejecución-mdd-04-01) y su [encargo](PROMPTS.md#p-mdd-04--implementación-de-la-infraestructura-mdd) registrados. | Completar las actividades de integración y validación y conservar sus encargos, resultados y revisión. | 04–10, 13 | Agente principal y subagentes cuando aporten valor | Media / Alta |
| AC-04 | Ejecutar y validar el software | Parcial. [V0 ejercitada](evidencias/v0/README.md) por SHA y árbol, con 364 pruebas locales, compilación y certificación de integración aprobadas. La [suite adicional `principal`](evidencias/v0/README.md#suite-playwright-principal) reprodujo un HTTP 409 en Pick & Pack. [F05 lo caracterizó y verificó la paridad dirigida](PILOTO_M01_PICK_PACK.md). [F06 cotejó Inventory con PostgreSQL y RabbitMQ](PILOTO_M03_INVENTORY.md). [F07](evidencias/f07/README.md) verificó el recorrido con ambos órdenes de despliegue. | Repetir la matriz con los tres pilotos integrados y comparar con V0. | 01, 05–09, 12 | npm, Docker Compose, CI | Alta / Alta |
| AC-05 | Usar agentes especializados en testing | Pendiente. Rol tester definido. | Registrar una ejecución especializada real de pruebas, su encargo, comandos, resultado y revisión, identificando el ejecutor real. | 09 | Agente tester, Vitest y Playwright | Media / Alta |
| AC-06 | Simular usuarios de perfiles distintos | Parcial. [Playwright de V0](evidencias/v0/README.md#certificación-de-integración) ejecutó flujos existentes con perfiles sintéticos. | Ejecutar los guiones académicos de simulación y trazar permisos, asignación y resultados. | 10 | Playwright, Compose, Mailpit | Media / Alta |
| AC-07 | Diseñar y ejecutar casos de prueba | Parcial. [Ejecuciones V0](evidencias/v0/ejecuciones.json) con 364 casos locales y las suites de navegador registradas por separado. [F04 aprobó 89 pruebas de infraestructura y sus mutaciones](evidencias/f04/37b47e363a2142b6eec9e88261beeec88fb6cf2a/resultado.json). [F05 verificó 35 casos locales y dos casos dirigidos antes y después](evidencias/f05/resultado.json). [F06 aprobó 13 pruebas locales y siete escenarios reales antes y después](evidencias/f06/resultado.json). [F07](evidencias/f07/comparacion.json) incluye rechazo, reintento y entrega real. | Ejecutar las suites transversales. Véase [trazabilidad](MATRIZ_TRAZABILIDAD.md). | 04–09 | Vitest, node:test, Playwright | Alta / Alta |
| AC-08 | Refactorizar bajo control | Cumplido en F11. [Candidatos de la auditoría](../../AUDITORIA_TECNICA.md#15-candidatos-para-refactorización). | Refactor acotado con caracterización previa, diff y preservación dirigida de invariantes. [Informe](refactorizacion/INFORME_REFACTORIZACION.md) | 11 | Git y pruebas de caracterización | Media / Alta |
| AC-09 | Probar regresión antes y después del refactor | Parcial. [Referencia V0](evidencias/v0/README.md) con comandos, resultados, condiciones y capturas por piloto. | Cotejar la misma matriz pre/post, registrar discrepancias y contrastar V0/V1/V2 según RNF-10, con evidencia funcional y visual. | 01, 11–12 | Git, Vitest, Playwright | Alta / Alta |
| AC-10 | Controlar y autorizar nuevas versiones | Parcial. [CI vigente](../../.github/workflows/ci.yml) y criterio de [autorización](DECISIONES.md). | Acta con criterios, evidencia, revisión candidata y decisión humana. | 13, 15 | CI, artefactos y acta | Media / Alta |
| AC-11 | Documentar prompts, scripts, procesos, decisiones y resultados | Parcial. [Prompts](PROMPTS.md), [bitácora](BITACORA.md) y [decisiones](DECISIONES.md) actualizados con los encargos y decisiones de F04–07. [Infraestructura](INFRAESTRUCTURA_MDD.md), [Pick & Pack](PILOTO_M01_PICK_PACK.md) e [Inventory](PILOTO_M03_INVENTORY.md) enlazan las verificaciones, junto con el [expediente arquitectónico](PILOTO_M05_RABBITMQ_REALTIME.md). | Mantener el expediente por fase con entradas, invocaciones, salidas y guía de reproducción. | 00–15 | Markdown y reportes sanitizados | Media / Alta |
| AC-12 | Presentar el proyecto profesionalmente en GitHub | Parcial. [README](../../README.md) y [documentación existente](../README.md). | Preparar navegación académica, demostración y evidencia verificables. Toda publicación requiere autorización correspondiente. | 14–15 | Markdown, diagramas, GitHub Actions | Baja / Media |

## Evidencia añadida en Fase 08

| Requisitos | Resultado acumulado |
| --- | --- |
| AC-01 y AC-02 | Los tres modelos, transformaciones y salidas canónicas se verificaron. Los cuatro módulos participaron en la aplicación integrada y los ensayos de mutación previos se cotejaron por huella. [Validación MDD](VALIDACION_V1.md#5-verificación-mdd). |
| AC-03 y AC-11 | Se registraron el encargo, las dos delegaciones, los comandos, las revisiones, la corrección de empaquetado y el expediente reproducible. [Prompts](PROMPTS.md#p-mdd-08--validación-integral-de-v1) · [Evidencia](evidencias/v1/README.md). |
| AC-04 y AC-07 | Se ejecutaron las suites web y de los diez servicios, el build con la corrección, la certificación aislada y los recorridos existentes. La situación exacta de CI y del navegador queda en el [dictamen](VALIDACION_V1.md#18-dictamen-técnico). |
| AC-06 | Se ejercitaron recorridos existentes con cliente, empleado y administrador sintéticos. Los guiones académicos de simulación siguen en F10. [Playwright](VALIDACION_V1.md#10-resultados-playwright-e-interfaz). |
| AC-09 y AC-10 | F08 aporta el contraste V0/V1 y los árboles del candidato. El refactor, la comparación con V2 y la autorización humana conservan sus fases previstas. [Matriz](evidencias/v1/MATRIZ_V0_V1.md). |

## Evidencia añadida en Fase 08-B

| Requisitos | Evidencia |
| --- | --- |
| AC-01 y AC-02 | El punto de control conserva el árbol MDD de F08. Los artefactos de los tres pilotos volvieron a verificarse en la revisión de mantenimiento. [Cotejo](evidencias/v1/cierre-08b/equivalencia.json) · [Ejecuciones](evidencias/v1/cierre-08b/ejecuciones.json). |
| AC-04, AC-07 y AC-10 | La auditoría de producción pasó 11/11. La reparación visual y el refuerzo de la prueba se separaron de los cambios MDD y de seguridad. [Dictamen y validaciones](VALIDACION_V1.md#20-cierre-dirigido--fase-08-b). |
| AC-09 y AC-11 | Los resultados originales y los de mantenimiento tienen trazas independientes. F12 debe contrastar las diferencias de acuse y dependencias por separado. [Matriz](evidencias/v1/MATRIZ_V0_V1.md#contraste-dirigido-de-fase-08-b). |

## Evidencia añadida en Fase 08-C

| Requisitos | Evidencia |
| --- | --- |
| AC-01 y AC-02 | Se conservaron el candidato MDD, los archivos de los tres pilotos y los resultados de F08-B con sus revisiones. [Git y comandos](evidencias/v1/cierre-08c/ejecuciones.json). |
| AC-04 y AC-07 | Configuración Compose y sintaxis aprobadas. La prueba previa real y el gate oficial quedaron bloqueados por Docker. [Dictamen](VALIDACION_V1.md#21-regresión-de-cancelación--fase-08-c). |
| AC-09, AC-10 y AC-11 | La futura corrección de cancelación se registra como mantenimiento separado. Se conservaron el encargo y el contraste histórico. [Matriz](evidencias/v1/MATRIZ_V0_V1.md#contraste-de-fase-08-c) · [Encargo](evidencias/v1/cierre-08c/prompt-recibido.md). |

### Resultados de la reanudación

| Requisitos | Evidencia |
| --- | --- |
| AC-01 y AC-02 | Los tres pilotos conservan sus artefactos y adaptadores. `mdd:check` y 91/91 casos de `mdd:test` pasaron en `6ef0b35`. [Ejecuciones](evidencias/v1/cierre-08c/reanudacion/ejecuciones.json). |
| AC-04 y AC-07 | La regresión real falló en F08-B y aprobó 3/3 en F08-C. Pasaron 71 pruebas de servicios, 7 de contratos y las comprobaciones de lint, tipos y build afectados. El gate reconfirmado pasó 13/13 en una ejecución, incluidos 15 casos Playwright. [Dictamen](VALIDACION_V1.md#22-reanudación-y-cierre-de-fase-08-c). |
| AC-09 y AC-11 | El contraste conserva las revisiones V0, MDD, F08-B y F08-C. La comparación con V2 sigue pendiente. [Matriz](evidencias/v1/MATRIZ_V0_V1.md#reanudación-de-fase-08-c). |

## Evidencia añadida en Fase 09

| Requisito académico | Estado y resultado |
| --- | --- |
| AC-01 y AC-02 | Los tres pilotos y archivos de producción se cotejaron con V1. La suite incluye los 91 casos MDD y la comprobación de deriva aprobó. [Evidencia](evidencias/f09/README.md) |
| AC-03 y AC-05 | Especialización y delegación verificables en el alcance de F09. El subagente real propuso 11 casos y ejecutó 79 pruebas. El principal validó sus resultados y repitió los casos con los lockfiles fijados. [Informe del agente](pruebas/INFORME_AGENTE_TESTER.md) |
| AC-04 y AC-07 | Cerrados para el alcance de testing de F09. Se formalizaron 53 casos, con 35 aprobados, 2 fallidos, 9 bloqueados y 7 no ejecutados. Se conserva el gate 13/13 aplicable a 6ef0b35 y se documentan límites de la ejecución nueva. [Catálogo](pruebas/CATALOGO_CASOS_PRUEBA.md) · [Evidencia](evidencias/f09/README.md) |
| AC-06 | Once perfiles, con roles y objetivos, preparados. La campaña de simulación permanece pendiente de F10. [Perfiles](pruebas/PLAN_PRUEBAS.md#perfiles-para-f10) |
| AC-09 y AC-10 | Referencias V0, V1 y mantenimiento preservadas. RNF-09 y RNF-10 siguen abiertos. La ventana de Pick & Pack se conserva como riesgo conocido. [Regresiones](pruebas/REGISTRO_DEFECTOS.md#referencias-de-regresión) |
| AC-11 | Se registran los prompts, comandos, casos, resultados, decisiones y límites de la ejecución. [Evidencias](evidencias/f09/README.md) · [Prompts](PROMPTS.md#p-mdd-09--agente-tester-y-casos-formales) |

## Evidencia añadida en Fase 10

| Requisitos académicos | Resultado |
| --- | --- |
| AC-01/02 | Los tres pilotos se ejercitaron mediante perfiles y `mdd:check` aprobó. |
| AC-03/05/06 | Un agente principal aplicó once consignas y ejecutó guiones reales de Chromium. Once perfiles aprobados en el alcance definido, sin nuevas delegaciones. |
| AC-04/07/11 | 8 casos operativos, 5 controles de cookies, 13 capturas y recuperación completa de cinco casos pendientes de F09. Registros, comandos y evidencias conservados por revisión. |
| AC-08/09/10 | Evidencia de partida para F11/F12. Pendientes de refactor, V2 y aprobación futura. |

[Informe de simulación](pruebas/SIMULACION_USUARIOS.md)

## Evidencia añadida en Fase 11

| Requisitos académicos | Resultado |
| --- | --- |
| AC-01 y AC-02 | MDD 91/91 y comprobación de deriva con huellas iguales. Los tres pilotos se ejercitaron en Compose aislado. |
| AC-04 y AC-07 | Verificaciones locales dirigidas y dos recorridos de Chromium aprobaron sobre V1 y V2. Se conservaron las salidas y su frontera de prueba. |
| AC-08 | Cumplido en F11. Dos archivos de producción, caracterización previa, diseño reversible y cuatro decisiones sintácticas menos en el alcance completo. |
| AC-09 | Comparación dirigida de V1/V2 aprobada, con 219 valores iguales. La matriz integral de las tres versiones queda en F12. |
| AC-10 y AC-11 | Candidata V2 fijada por SHA y árbol, con commits de pruebas y documentación independientes. La aprobación de liberación conserva su fase. |

[Informe y alcance](refactorizacion/INFORME_REFACTORIZACION.md) · [Evidencias](evidencias/f11/README.md)

## Evidencia añadida en Fase 12

| Requisitos académicos | Resultado |
| --- | --- |
| AC-01 y AC-02 | Tres pilotos comprobados. V1 y V2 conservan las huellas de los cuatro módulos generados, la infraestructura y los consumidores. |
| AC-04 y AC-07 | Seis recorridos comunes y el observador de integración pasaron en cada revisión, con reconfirmación dirigida de USR-01 en V2. Los gates y los paquetes se detallan por revisión. |
| AC-08 y AC-09 | V1/V2 coinciden en 233 valores comparables. V0 difiere del mantenimiento en el acuse. Se preservan capturas y evidencia específica de F05–F07. |
| AC-10 y AC-11 | Referencias inmutables y decisión técnica reproducible para la revisión candidata. La autorización consolidada corresponde a F13. |

[Informe y dictamen](RESULTADOS_REGRESION.md) · [Evidencias](evidencias/f12/README.md)

## Evidencia añadida en Fase 13

| Requisitos académicos | Resultado |
| --- | --- |
| AC-01/02 | Validación, transformaciones, deriva y pruebas MDD en CI. Tres pilotos respaldados por evidencia funcional aplicable de F12. |
| AC-03/05/11 | Un agente principal, prompt literal, decisiones, matriz y evidencia reproducible por SHA. |
| AC-04/07 | Verificación local del nuevo control y ensayos negativos. Evidencia histórica de código e integración reutilizada por alcance. CI remoto configurado, pendiente de ejecución. |
| AC-08/09 | Identidad de los insumos V2 y comparación F12 aplicable. RNF-09 y RNF-10 siguen parciales, con diferencias visuales caracterizadas. |
| AC-10 | Evaluación de F13 completada. Dictamen técnico de producto RECHAZADO por el criterio obligatorio de CRM. Aprobación humana pendiente. |

[Quality Gate](QUALITY_GATE.md) · [Matriz de control](MATRIZ_CONTROL_CALIDAD.md) · [Acta](ACTA_CONTROL_CALIDAD.md).

## Evidencia añadida en Fase 13-B

| Requisitos académicos | Resultado |
| --- | --- |
| AC-01/02 | 91 casos MDD y siete huellas. Los tres pilotos conservan su evidencia histórica aplicable. |
| AC-04/07/09 | Reproducción original, regresiones obligatorias y ensayo aislado acreditan QG-CR-01 en mantenimiento. Certificación integrada y CI remoto de la revisión nueva pendientes. |
| AC-10/11 | Commits funcional y de pruebas separados, revisión y árbol verificados, expediente de reevaluación y dictamen bloqueado. Aprobación humana pendiente. |

[Expediente F13-B](evidencias/f13/cierre-13b/README.md) · [Acta](ACTA_CONTROL_CALIDAD.md#reevaluación-f13-b).

## Evidencia añadida en Fase 14

| Requisitos | Evidencia entregada | Estado para revisión académica |
| --- | --- | --- |
| AC-01/02 | [Informe](INFORME_FINAL.md#13-metamodelos-pim-y-psm) e [índice de los pilotos](INDICE_EVIDENCIAS.md). | Modelos, generación, ejecución y mutaciones respaldados por sus fases originales. |
| AC-03/05/06/07 | [Índice de encargos](PROMPTS.md#índice-de-encargos-ejecutados), [tester](pruebas/INFORME_AGENTE_TESTER.md) y [simulación](pruebas/SIMULACION_USUARIOS.md). | Agentes, casos formales y perfiles trazables a los registros de ejecución. |
| AC-04/08/09 | [Comparación histórica](INFORME_FINAL.md#21-comparación-v0-candidato-v1-v2-y-mantenimiento). | Evidencia por alcance y por SHA. Alcance operativo y visual pendiente donde corresponde. |
| AC-10 | [Acta](ACTA_CONTROL_CALIDAD.md#reevaluación-f13-b) y [entrada de auditoría](ENTRADA_AUDITORIA_F15.md). | Dictamen bloqueado por falta de evidencia y aprobación humana pendiente. |
| AC-11 | [Informe](INFORME_FINAL.md), [bitácora](BITACORA.md#ejecución-mdd-14-01), [prompts](PROMPTS.md#p-mdd-14--documentación-académica-final) e [índice](INDICE_EVIDENCIAS.md). | Expediente consolidado para revisión independiente. |
| AC-12 | [README](../../README.md#proyecto-académico-de-desarrollo-basado-en-modelos), [guía](GUIA_DEMOSTRACION.md) y [revisión de publicación](REVISION_PUBLICACION.md). | Presentación local preparada. Pendientes de publicación y autorización conservados. |

## Corte independiente F15

| Estado | Criterios | Base del juicio |
|---|---|---|
| CUMPLIDO | AC-01, AC-02, AC-03, AC-04, AC-05, AC-06, AC-07, AC-08, AC-09, AC-11 | Tres cadenas, validaciones por revisión, delegación y simulación acreditadas, pruebas formales, caracterización, diferencial y expediente. |
| PARCIAL | AC-10 | Controles comprobados; certificación del mantenimiento, CI remoto, acreditación RNF y decisión humana pendientes. |
| PARCIAL | AC-12 | Guía y navegación comprobadas en distribución local. Demostración integral desde copia limpia, decisión pública y publicación pendientes. |

[Evaluación individual con evidencia, limitación y recomendación](AUDITORIA_FINAL.md#17-evaluación-académica-independiente).

## Cierre documental de certificación remota F15

| Criterios originales | Resultado vigente | Evidencia y obligación pendiente |
| --- | --- | --- |
| AC-01 a AC-09 y AC-11 | **CUMPLIDOS (10)** | Conservan la evidencia de los modelos, transformaciones, IA, ejecución, testing, perfiles, refactor, regresión y documentación descrita en el corte F15. CI amplía AC-04 y AC-07 para la revisión pública certificada. |
| AC-10 · Controlar y autorizar nuevas versiones | **PARCIAL** | El acta, la revisión candidata, la certificación integrada y CI remoto acreditan el control de versiones. La decisión humana del acta, exigida por el criterio original, está **PENDIENTE**. El dictamen técnico sigue bloqueado por las obligaciones de RNF-09 y RNF-10. |
| AC-12 · Presentar el proyecto profesionalmente en GitHub | **PARCIAL** | La rama pública, su README, navegación, guía y evidencia remota cubren la parte de presentación y publicación documental autorizada. El criterio original incluye demostración verificable. El ensayo integral de instalación y recorrido en vivo desde una copia limpia sigue pendiente según F15-08. |

[Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) · [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md) · [Guía de demostración](GUIA_DEMOSTRACION.md)
