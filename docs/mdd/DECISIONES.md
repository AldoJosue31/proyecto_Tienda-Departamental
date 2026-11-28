# Registro de decisiones

Las decisiones de Fase 00 se adoptaron para preparar el proyecto local. Las decisiones que cambien alcance, contratos o criterios de aceptación deberán indicar fecha, motivo, impacto, evidencia y responsable antes de aplicarse.

| ID | Decisión | Motivo y consecuencia |
| --- | --- | --- |
| D-00-01 | Identificar V0 por el commit y el árbol de `main` observados al inicio. | El par coincide con el árbol de la auditoría. El informe preexistente es un insumo local fuera de V0. Véase [Estado](ESTADO_PROYECTO.md#identidad-de-v0). |
| D-00-02 | Crear la rama solicitada desde HEAD mediante `git switch -c`, en el directorio actual. | La rama era nueva y compartía el mismo punto de partida. Git pudo conservar intacto el archivo sin seguimiento. La documentación queda pendiente de commit. Véase [Bitácora](BITACORA.md#ejecución-mdd-00-01). |
| D-00-03 | Limitar el alcance a M-01, M-03 y M-05 y mantener las fronteras de los servicios. | Los pilotos cubren perspectivas funcional, estructural y arquitectónica usando puntos de consumo existentes. Otras áreas solo intervienen como dependencias o en regresión. Véase [Plan](PLAN_MAESTRO.md#tres-pilotos). |
| D-00-04 | Exigir una cadena PIM → PSM validable → código integrado. | M2M y M2T podrán verificarse por separado mediante IDs, regeneración idéntica y una prueba que distinga el efecto del cambio de modelo. Formato y herramientas se resuelven en F03–F04. Véase [Plan](PLAN_MAESTRO.md#cadena-reproducible-y-puntos-de-validación). |
| D-00-05 | Ejecutar cambios de datos y pruebas de fallos solo con fixtures sintéticos en un entorno desechable. | Aísla el entorno principal y permite repetir comparaciones. Los reportes se vinculan con revisión, configuración sanitizada y códigos de salida. Véase [Guía de pruebas](../guia-demostracion-requisitos.md#pruebas-que-alteran-servicios-únicamente-en-aislado). |
| D-00-06 | Separar evaluación de calidad y autorización humana. | Calidad recomienda un candidato por SHA y evidencia. La persona responsable autoriza explícitamente push, merge definitivo y despliegue, si se solicitan. Véase [AGENTS.md](../../AGENTS.md#desarrollo-basado-en-modelos). |
| D-00-07 | Realizar la preparación con el agente principal. | La preservación del trabajo y la edición coordinada de los documentos se resolvieron sin delegación. El [plan de roles](PLAN_MAESTRO.md#roles-y-coordinación-de-ia) define futuras asignaciones sin anticipar sus ejecuciones. |
