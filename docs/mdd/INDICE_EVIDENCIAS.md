# Índice de evidencias académicas

En el expediente original, las revisiones abreviadas se resuelven con `git rev-parse <sha>` y `git rev-parse "<sha>^{tree}"`. La [procedencia de la entrega pública](PROCEDENCIA_ENTREGA_PUBLICA.md) indica cuáles requieren acceso autorizado al expediente local. La [tabla de identidades](INFORME_FINAL.md#21-comparación-v0-candidato-v1-v2-y-mantenimiento) reúne los SHA completos de las revisiones funcionales. Los ensayos con cambios de estado se reproducen en copias y entornos desechables, con los locks y fixtures de sus expedientes.

## Fases, requisitos y reproducción

**★** indica una entrada prioritaria para la evaluación.

| Fase | Requisitos y modelo | Prueba, resultado y revisión | Ruta y procedimiento |
| --- | --- | --- | --- |
| 00 | AC-11, RNF-08 · preparación | V0 fijada en `fc297e3`. Alcance y reglas desde la preparación. | [Estado](ESTADO_PROYECTO.md#identidad-de-v0) · [Bitácora](BITACORA.md#ejecución-mdd-00-01). Cotejar árbol y consultar el encargo. |
| 01 ★ | AC-04/07/09, RF-10/13/14, RNF-08 · línea base | V0 `fc297e3`: 364/364 y gate 14/14. HTTP 409 en suite adicional. | [Expediente](evidencias/v0/README.md) · [Procedimiento](evidencias/v0/PROCEDIMIENTO.md). Materializar revisión y usar el protocolo aislado. |
| 02 ★ | AC-01, RF-01–17 · UML | `7d772a9`: 41 fuentes y 41 SVG. | [Informe](MODELADO_UML.md) · [Inventario](../../models/uml/README.md). Emparejar fuente/SVG por ruta y cotejar IDs en la matriz. |
| 03 | AC-01/02, RF-14/10/13 · M-01/03/05 | `0ba49d9`: diseño de tres metamodelos, PIM, PSM y reglas M2M/M2T. | [Especificación](ARQUITECTURA_MDD.md). Revisar esquemas, mapeos y restricciones de plataforma. |
| 04 ★ | AC-02/07, RNF-08 · tres pilotos | `8e31fdc`: infraestructura; el [expediente](evidencias/f04/37b47e363a2142b6eec9e88261beeec88fb6cf2a/resultado.json) fija el árbol de prueba, 89/89 y siete hashes. | [Comandos y deriva](INFRAESTRUCTURA_MDD.md). Aplicar comandos MDD en copia limpia y comparar huellas. |
| 05 ★ | AC-02/04, RF-14, RNF-01 · M-01 | `e5b6e2b`: T-M-01-01/02, 35/35 y mutación HTTP 200→409. | [Piloto](PILOTO_M01_PICK_PACK.md) · [Reproducción](evidencias/f05/README.md). Aplicar fixture, esperar versión, cotejar respuesta, envío y outbox. |
| 06 ★ | AC-02/04, RF-10, RNF-03/04 · M-03 | `d8083ea`: T-M-03-01/02, siete filas de paridad y cambio observado en outbox. | [Piloto](PILOTO_M03_INVENTORY.md) · [Reproducción](evidencias/f06/README.md). Comparar saldo, umbral y evento en el stack indicado. |
| 07 ★ | AC-02/04, RF-13, RNF-01/04 · M-05 | `5c65a41`: T-M-05-01/02, 91/91 MDD, recuperación, DLQ y socket autorizado. | [Piloto](PILOTO_M05_RABBITMQ_REALTIME.md) · [Reproducción](evidencias/f07/README.md). Comparar despliegues mixtos y topología derivada con broker aislado. |
| 08 | AC-01/04, RNF-08/10 · tres pilotos | `9236355`: candidato corregido de empaquetado, gate 14/14, seguridad y acuse pendientes en esa corrida. | [Validación](VALIDACION_V1.md) · [Expediente](evidencias/v1/README.md). Comparar candidatos y casos adicionales con el oráculo original. |
| 08-B | AC-04/07/10, RF-14, RNF-02/04 | `33afcb6`: acuse, producción 11/11, 7/7 de principal, bloqueo de restitución en certificación. | [Cierre dirigido](evidencias/v1/cierre-08b/README.md). Consultar instalación, auditoría y comparación de resultados. |
| 08-C ★ | AC-04/07/09, RF-09/10, RNF-03/04 · Inventory | V1 `6ef0b35`: recuperación 3/3; gate 12/13 y luego 13/13. | [Cierre y reanudación](evidencias/v1/cierre-08c/README.md). Comprobar canal, restitución y orden del gate. |
| 09 ★ | AC-03/05/07, RF-02/16, RNF-02/03 y cobertura transversal | `5b38469`: 53 casos, 475/475 locales. Tester real y hallazgos CRM y oráculo. | [Casos](pruebas/CATALOGO_CASOS_PRUEBA.md) · [Expediente](evidencias/f09/README.md) · [Tester](pruebas/INFORME_AGENTE_TESTER.md). Seleccionar caso y seguir fixture/oráculo vinculado. |
| 10 ★ | AC-06/07, RF-01/02/07/08/10/13/14, RNF-01/02 · tres pilotos | `c47d84f` sobre código V1: once perfiles, ocho casos Playwright y cinco controles Chromium. | [Resultados por perfil](pruebas/SIMULACION_USUARIOS.md) · [Reproducción](evidencias/simulacion-usuarios/README.md). Preparar fixtures y observar navegador, permisos y efectos. |
| 11 ★ | AC-08/09, RF-14/15, RNF-10 · Logistics | `3770cac` caracteriza antes de `8495031`. 219 valores equivalentes en el alcance dirigido. | [Informe y métricas](refactorizacion/INFORME_REFACTORIZACION.md) · [Guion](evidencias/f11/README.md). Revisar el diff y medir las dos rutas con el mismo método. |
| 12 ★ | AC-04/09, RNF-09/10 · tres pilotos | `de7165d` archiva la prueba de V2 `8495031`. 481/481, 13/13, 233/233 V1/V2. | [Resultados](RESULTADOS_REGRESION.md) · [Matriz diferencial](evidencias/f12/MATRIZ_DIFERENCIAL.md) · [Protocolo](evidencias/f12/PROTOCOLO.md). Fijar revisiones y harness, cotejar observables y capturas. |
| 13 ★ | AC-10, RNF-08/09/10 · Quality Gate | CI `ee851df`, cierre `2916b7a`. Verificación local del gate y rechazo histórico de V2 por F09-CRM-01. | [Quality Gate](QUALITY_GATE.md) · [Evidencia](evidencias/f13/README.md) · [Acta](ACTA_CONTROL_CALIDAD.md). Ejecutar el control local MDD o revisar el YAML y los casos del agregador. |
| 13-B ★ | AC-07/10, RF-16, RNF-03 · CRM | Corrección `aa2de15`, verificación `ffd2687`, expediente `0fc406b`. QG-CR-01 aprobado, dictamen bloqueado. | [Expediente y reproducción](evidencias/f13/cierre-13b/README.md) · [Criterios vigentes](MATRIZ_CONTROL_CALIDAD.md#reevaluación-f13-b). Consultar controles CRM/BFF y reproducción HTTP/PostgreSQL. |
| 14 | AC-11/12 · documentación y entrega | Rama `feature/mdd-fase-14-documentacion`, base `0fc406b`. Cotejos documentales y de identidad. | [Informe](INFORME_FINAL.md) · [Guía](GUIA_DEMOSTRACION.md) · [Privacidad](REVISION_PUBLICACION.md) · [Entrada F15](ENTRADA_AUDITORIA_F15.md). |

Para trazas detalladas por RF/RNF, regla y caso T-M, consultar la [matriz de trazabilidad](MATRIZ_TRAZABILIDAD.md). Para el estado de cada requisito académico, consultar la [matriz de cumplimiento](MATRIZ_CUMPLIMIENTO.md). Los casos de F09 conservan el estado de su campaña y enlazan las resoluciones posteriores.

## Selección de diagramas, capturas y controles

| Tema | Recurso seleccionado | Pregunta que permite responder |
| --- | --- | --- |
| Arquitectura | [Componentes](../../models/uml/componentes/ARQ-01-componentes.svg) · [Despliegue](../../models/uml/despliegue/DEP-01-docker-compose.svg) | ¿Qué ejecuta cada dominio y cómo se levanta el stack? |
| Casos de uso | [Vista general](../../models/uml/casos-de-uso/UC-01-general.svg) | ¿Qué actores y límites ya existían? |
| Transformación MDD | [Flujo Mermaid y reglas](INFORME_FINAL.md#14-transformaciones-m2m-y-m2t) · [Especificación](ARQUITECTURA_MDD.md) | ¿Qué entrada produce cada artefacto ejecutable? |
| M-01 | [Estados](../../models/uml/estados/M-01-pick-pack.svg) · [Tablero USR-07](evidencias/simulacion-usuarios/USR-07/vista.png) | ¿Qué transiciones y guardias usa Logistics? |
| M-03 | [Estructura Inventory](../../models/uml/clases/M-03-inventario.svg) · [Umbral USR-06](evidencias/simulacion-usuarios/USR-06/reabastecimiento.png) | ¿Qué regla produce el aviso de reabastecimiento? |
| M-05 | [Binding](../../models/uml/eventos/M-05-binding-stock-realtime.svg) · [Dashboard USR-10](evidencias/simulacion-usuarios/USR-10/vista.png) | ¿Cómo llega un movimiento hasta la pantalla? |
| Refactor y mantenimiento | [Diseño de extracción](evidencias/f11/diseno-previo.md) · [V0 sin acuse](evidencias/f12/v0/perfiles/USR-08/vista.png) · [V2 con acuse](evidencias/f12/v2/perfiles/USR-08/vista.png) | ¿Qué corresponde al mapeo y qué al mantenimiento de interfaz? |
| Quality Gate | [Flujo de jobs](QUALITY_GATE.md#auditoría-dirigida-del-workflow) · [Gate V2](evidencias/f12/v2/gate.json) · [Matriz F13-B](MATRIZ_CONTROL_CALIDAD.md#reevaluación-f13-b) | ¿Qué está acreditado y qué sigue pendiente? |

Las 13 capturas F10 originales están enlazadas en la [matriz de perfiles](pruebas/SIMULACION_USUARIOS.md#matriz-de-resultados-por-perfil). Las comparaciones F11 y F12 se conservan en expedientes distintos.

## Auditoría independiente F15

[Dictámenes y hallazgos](AUDITORIA_FINAL.md) · [Git, publicación y gate](evidencias/f15/inspeccion.json) · [Modelos y pilotos](evidencias/f15/modelos.md) · [Pruebas, simulación y regresión](evidencias/f15/pruebas.md).

## Cierre documental de certificación remota F15

| Evidencia | Recurso |
| --- | --- |
| Ejecución y artefacto asociados al SHA | [GitHub Actions](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113) · [Metadatos, jobs y huellas](evidencias/f15/cierre-remoto-46386192113/verificacion-remota.json) |
| Gate, series, latencias y revisión de privacidad | [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md) · [Gate 14/14](evidencias/f15/cierre-remoto-46386192113/reportes/verification-ci-gate.json) · [Estabilidad](evidencias/f15/cierre-remoto-46386192113/reportes/verification-stability.json) |
| Dictámenes y hallazgos resueltos | [Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) · [Matriz de calidad](MATRIZ_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) · [Matriz académica](MATRIZ_CUMPLIMIENTO.md#cierre-documental-de-certificación-remota-f15) · [Seguimiento F15](AUDITORIA_FINAL.md#cierre-documental-de-certificación-remota-f15) |
| Referencia histórica V2 | [481/481 de F12 y gate local 13/13](RESULTADOS_REGRESION.md) |
