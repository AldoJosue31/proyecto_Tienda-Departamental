# Plan maestro de Desarrollo Basado en Modelos

El objetivo académico es demostrar que un cambio en un modelo validado puede regenerar código utilizado por la tienda y producir un efecto comprobable. La aceptación de la versión exige conservar la apariencia, funcionalidades, tecnologías, contratos, reglas comerciales y seguridad de V0. El alcance toma como entrada la [auditoría técnica, §§14–19](../../AUDITORIA_TECNICA.md#14-oportunidades-de-desarrollo-basado-en-modelos) y los [contratos vigentes](../arquitectura.md).

## Tres pilotos

| Modelo | Alcance | Salida prevista y punto de integración | Criterio de aceptación |
| --- | --- | --- | --- |
| M-01 · Funcional · Logistics | Estados, actores, guardias y efectos de Pick & Pack. Incluir entrega y cancelación predespacho en la caracterización de fronteras. | Política TypeScript de transición consumida por `changeStatus`. Mantener controles de versión, persistencia, historial y publicación existentes. | Comparar transiciones válidas e inválidas, guardias, versión, actor, estado, HTTP y evento con V0. |
| M-03 · Estructural · Inventory | Stock por variante y sucursal, reservas, movimientos, disponibilidad y punto de reorden. | Predicado de bajo stock y alcance del validador de movimientos por confirmar en F04. Integrar la pieza generada en Inventory, con paridad respecto al SQL y sus invariantes. | Probar reservas, umbral inclusivo y nulo, cantidades inválidas y saldos no negativos. Cotejar con la consulta y el evento de bajo stock en integración. |
| M-05 · Arquitectónico · Inventory → RabbitMQ → Realtime | Un enlace de stock. Outbox, evento `inventory.stock.changed.v1`, binding, cola, reintentos, DLQ y notificación `stock.updated`. | Descriptor de topología y constantes TypeScript consumidas por el binding de Realtime. Conservar el contrato del productor y de Socket.IO. | Detectar una clave incompatible en una prueba de contrato y comprobar, con una mutación de stock en el entorno aislado, que la consola autorizada se actualiza. |

Los demás dominios son dependencias o superficies de regresión. Una ampliación a otros pilotos requiere una decisión registrada y autorización.

## Fases y entregables

Se ejecuta cada fase por solicitud expresa y se conservan los resultados por revisión. La numeración de este plan es independiente de la numeración histórica de la tienda.

| Fase | Trabajo | Evidencia de cierre |
| --- | --- | --- |
| 00 · Preparación | Fijar identidad V0, rama, alcance, reglas y seguimiento. | Siete documentos, reglas persistentes y cotejo de Git. |
| 01 · Línea base | Reproducir V0 en un entorno aislado. Fijar comandos, fixtures, versiones, oráculos y capturas de referencia. | Informe por SHA y árbol con resultados observados, diferencias respecto a la evidencia histórica y bloqueos. |
| 02 · UML | Modelar estados y actividad de Pick & Pack, clases y datos de Inventory, componentes y secuencia de eventos. | Fuentes editables revisadas contra V0 con IDs de requisito y regla. |
| 03 · Diseño MDD | Definir metamodelos, esquemas PIM/PSM, invariantes, IDs y mapeo M2M/M2T. | Especificación versionable con entradas válidas e inválidas y revisión de compatibilidad. |
| 04 · Generadores | Implementar validación de modelos y comandos reproducibles de transformación. | PSM validable, código generado estable, diagnóstico de entradas inválidas y comprobación de deriva. |
| 05 · Piloto M-01 | Integrar la política generada en el flujo de Logistics. | Pruebas dirigidas de guardias y efectos, más una demostración controlada de regeneración. |
| 06 · Piloto M-03 | Integrar los artefactos estructurales generados en Inventory. | Pruebas de límites, movimientos y paridad con persistencia y eventos. |
| 07 · Piloto M-05 | Integrar el binding generado en Realtime. | Contrato del evento y prueba en stack aislado que observe la actualización real. |
| 08 · Validación | Validar los tres flujos MDD de extremo a extremo. | Regeneraciones repetidas idénticas y cambio de modelo con efecto medido en cada piloto. |
| 09 · Testing | Catalogar y ejecutar pruebas unitarias, de contrato, integración y E2E según la matriz. | Casos con fixtures y oráculos, prueba de los fallos previstos y reporte de suites completas. |
| 10 · Simulación | Ejecutar recorridos con ADMIN, EMPLOYEE, repartidor asignado y CUSTOMER sintéticos. | Guiones reproducibles, resultados positivos y negativos, capturas sanitizadas. |
| 11 · Refactorización | Caracterizar y ejecutar un refactor acotado dentro de los pilotos. | Revisión prerrefactor verificable, diff y pruebas específicas con invariantes conservados. |
| 12 · Regresión | Repetir la misma matriz antes y después del refactor. Contrastar el candidato con V0. | Comparación reproducible de resultados, contratos y capturas y explicación de las diferencias. |
| 13 · Calidad | Evaluar el candidato por SHA frente a criterios obligatorios. | Acta con evidencia, bloqueos, decisión y autoridad responsable. |
| 14 · Documentación | Preparar la guía reproducible de instalación, modelos, generadores, pruebas, simulación y entrega. | Recorrido verificado desde una copia limpia y navegación académica preparada para GitHub. |
| 15 · Auditoría final | Cotejar implementación, trazabilidad, evidencias y cumplimiento de la entrega MDD. | Informe final con hallazgos, límites y decisión por revisión. |

## Cadena reproducible y puntos de validación

1. Versionar un PIM declarativo por piloto con IDs estables de requisito, regla y elemento. M2M valida el PIM y produce un PSM versionable y validable con referencias a esos IDs. M2T valida el PSM y emite TypeScript consumido por el flujo normal.
2. En F03–F04 fijar formato, herramientas, rutas, comandos y entorno desde el repositorio actual. Las salidas conservarán orden estable y carecerán de fechas variables o rutas de máquina. Dos ejecuciones desde las mismas entradas deben producir los mismos bytes. Una verificación detectará deriva entre el modelo y los artefactos guardados.
3. Demostrar cada cambio de modelo en una copia aislada mediante una prueba que distinga la salida anterior de la regenerada. Regresar al modelo aprobado y verificar la paridad con V0 antes de considerar el candidato.
4. Durante F04–F07 y F11 correr pruebas específicas. En F01, F08, F09 y F12 conservar resultados de las suites completas aplicables y de lint, tipos, compilación e integración. F13 revisa esos resultados para el SHA candidato y solicita una corrida completa si no cuenta con evidencia vigente de esa revisión. Los [comandos existentes](../../README.md#verificaciones-de-código) y el [workflow](../../.github/workflows/ci.yml) son el punto de partida.
5. En F01 y F12 usar las mismas versiones, configuración sanitizada y fixtures comparables para cada contraste. Distinguir la comparación V0/candidato de la comparación prerrefactor/posrefactor. Los casos de navegador que alteran datos deben apuntar a un stack desechable con proyecto, puertos, volúmenes, base y broker independientes, cuentas sintéticas y proveedores de captura o simulación. Consultar la [guía de pruebas](../guia-demostracion-requisitos.md#pruebas-que-alteran-servicios-únicamente-en-aislado) y la [guía de recuperación](../recuperacion.md).
6. Calidad valida generación, pruebas obligatorias, contratos, seguridad, equivalencia visual y trazabilidad. Un fallo, una ejecución bloqueada o evidencia faltante en un criterio obligatorio impiden declararlo aprobado. El acta identifica la revisión y la decisión humana. Push, merge definitivo y despliegue requieren autorización explícita.

## Roles y coordinación de IA

| Rol conceptual | Responsabilidad | Salida comprobable |
| --- | --- | --- |
| Analista | Delimitar alcance, actores, requisitos y casos de aceptación. | Requisitos y fuentes enlazados en la matriz de trazabilidad. |
| Arquitecto | Definir fronteras de dominio y plataforma, compatibilidad y reversión. | Mapa de componentes, contratos y decisiones. |
| Modelador | Formalizar invariantes, modelos y mapeo de elementos PIM/PSM. | Modelos editables y ejemplos validados. |
| Desarrollador | Implementar generadores e integrar las salidas. | Código reproducible, punto de consumo y prueba dirigida. |
| Tester | Diseñar oráculos y ejecutar pruebas, incluidas fronteras y fallos. | Catálogo, comandos, códigos de salida y reportes por revisión. |
| Simulador | Ejecutar recorridos de perfiles sintéticos en el entorno aislado. | Guiones, observaciones y capturas sanitizadas. |
| Refactorizador | Mejorar la estructura bajo invariantes y pruebas de caracterización. | Diff acotado y referencias a la comparación antes/después. |
| Responsable de calidad | Contrastar la evidencia con los criterios y documentar la recomendación. | Acta por revisión para decisión del responsable humano. |
| Documentador | Registrar prompts, decisiones, procedimientos y evidencia. | Documentación y bitácora reproducibles. |

Los roles describen responsabilidades. La ejecución real se anota por fase. Si una delegación aporta valor y está permitida, el coordinador asigna entradas, permisos, rutas y salida a cada subagente. Mantiene un máximo de dos simultáneos, evita escrituras concurrentes sobre el mismo archivo y verifica personalmente el resultado. La Fase 00 se ejecutó con un agente principal y cero subagentes. CI y scripts son herramientas deterministas.

## Registros

El [estado](ESTADO_PROYECTO.md) es el punto de entrada de cada fase. La [bitácora](BITACORA.md) registra ejecuciones. Los [prompts](PROMPTS.md) y las [decisiones](DECISIONES.md) conservan el contexto. Las matrices de [trazabilidad](MATRIZ_TRAZABILIDAD.md) y [cumplimiento](MATRIZ_CUMPLIMIENTO.md) sustentan la aceptación.
