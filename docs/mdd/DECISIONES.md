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
| D-02-01 | Abrir `feature/mdd-fase-02-modelado` desde `0604c20` con las evidencias MDD transferidas. | `main` local y `origin/main` conservan sus punteros. El diff de fuentes funcionales contra V0 es vacío. |
| D-02-02 | Mantener un modelo canónico por piloto, con guardias, invariantes y bindings identificables. | Las vistas auxiliares apuntan al modelo principal y a su ficha. Fase 03 podrá referenciar esos IDs y caracterizar la compatibilidad observada. |
| D-02-03 | Reutilizar las figuras universitarias 8 y 9 en fuentes PlantUML. | Conservan el recorrido verificado de búsqueda y promoción. Las demás figuras aportan conceptos a vistas ampliadas. Véase [revisión](MODELADO_UML.md#reutilización-de-la-memoria-universitaria). |
| D-02-04 | Resolver diferencias documentales con migraciones, guardias y bindings del árbol V0. | Se registran, entre otras, la audiencia de Realtime y la emisión de derechos en CRM. Los ER se organizan por base con FK locales. |

## Fase 03 · 28 de noviembre de 2026

Decisiones del agente principal dentro del encargo P-MDD-03. La [arquitectura](ARQUITECTURA_MDD.md) contiene sus contratos y límites.

| ID | Decisión | Motivo y consecuencia |
| --- | --- | --- |
| D-03-01 | Preservar F02 en `7d772a9` y abrir `feature/mdd-fase-03-arquitectura` desde ese commit local. | Los 96 archivos pertenecían al expediente de modelado. Se conservaron también tres observaciones de espacios del diff original. |
| D-03-02 | Usar tres esquemas especializados por nivel, cabecera mínima, JSON, Zod, TS, tsx, npm y Vitest existentes. | La herramienta verifica integridad y semántica y los servicios siguen compilando por separado. |
| D-03-03 | Materializar tres PSM versionados y cuatro módulos locales. | M2M y M2T se verifican por separado. Las salidas reproducibles permiten revisión de deriva antes de escribir. |
| D-03-04 | Generar la política operativa de Logistics, los cálculos/límites de Inventory y los dos extremos locales del enlace de stock. | La precedencia de errores, SQL, locks, efectos y contrato heredado permanecen en sus fronteras. Un cambio de modelo tiene una prueba observable por piloto. |
| D-03-05 | Caracterizar el 409 antes de F05 y reservar medición y comparación V0/V1/V2 para sus fases. | Un fallo previo, una meta propuesta y un resultado verificado tienen estados distintos en las matrices. |

## Fase 04 · 28 de noviembre de 2026

Decisiones del agente principal dentro de [P-MDD-04](PROMPTS.md#p-mdd-04--implementación-de-la-infraestructura-mdd). Los resultados se registran en la [evidencia F04](evidencias/f04/37b47e363a2142b6eec9e88261beeec88fb6cf2a/resultado.json).

| ID | Decisión | Motivo y consecuencia |
| --- | --- | --- |
| D-04-01 | Partir de `0ba49d9` en `feature/mdd-fase-04-generadores` y preservar `7d772a9`. | Ambos puntos de control son ancestros y la rama de F03 tenía el árbol limpio. Se reutilizan Zod, TypeScript, tsx y Vitest de los locks existentes. |
| D-04-02 | Aplicar el orden canónico de §9 al conjunto `checks["INV-02"]`. | El PSM de ejemplo de M-03 presenta ese conjunto en orden descriptivo. Se ordenan sus cuatro valores y la comparación con §8 conserva su igualdad como conjunto. |
| D-04-03 | Rechazar claves JSON repetidas y propiedades ignoradas por Zod que incumplen el esquema cerrado. | Un ID en un registro debe aparecer una sola vez. El cargador comprueba claves incluso si una usa escapes y el validador informa una propiedad `__proto__` omitida por Zod. |
| D-04-04 | Registrar la revisión de la evidencia con el SHA del árbol Git evaluado. | La copia limpia del índice identifica código, pruebas y artefactos antes de adjuntar el expediente al commit de la fase. La evidencia conserva también el commit base. |
| D-04-05 | Verificar mutaciones y contratos en copias temporales y un canal instrumentado. | La evidencia mide la decisión generada de cada piloto y permite conservar los adaptadores de V0. El 409, RNF-09 y RNF-10 conservan sus pendientes. |

## Fase 05 · 28 de noviembre de 2026

Decisiones del agente principal dentro de [P-MDD-05](PROMPTS.md#p-mdd-05--integración-del-piloto-pick--pack).

| ID | Decisión | Motivo y consecuencia |
| --- | --- | --- |
| D-05-01 | Ejecutar desde `8e31fdc` en `feature/mdd-fase-05-pick-pack` y usar una copia separada de `fc297e3` para V0. | El Compose de F05 fijó imágenes de soporte por ID y usó sus propios puertos, redes, volúmenes y secretos. Web y Logistics se reconstruyeron desde V0. [Aislamiento](evidencias/f05/resultado.json) |
| D-05-02 | Tratar el 409 como conflicto legítimo de versión disparado por la sincronización del caso histórico. | El navegador envió 1 y se persistió 2. El reenvío informó `SHIPMENT_VERSION_CONFLICT` y el recorrido sincronizado aprobó. Se espera la respuesta y el estado actualizado en la prueba. La ventana de concurrencia del cliente queda documentada para tratamiento independiente. [Diagnóstico](evidencias/f05/DIAGNOSTICO_HTTP_409.md) |
| D-05-03 | Delegar únicamente la decisión operativa de `changeStatus` a la política generada. | Un mapa exhaustivo traduce los cinco motivos a HTTP con códigos y mensajes V0. Se preservan la reexportación de `allowedOperationalTransition`, la protección de asignación, la fila bloqueada y el UPDATE condicional. |
| D-05-04 | Mantener los modelos canónicos y demostrar la mutación en dos imágenes de Logistics del stack desechable. | La sustitución temporal de PP-T02 cambió el PSM, el TS y el resultado de PATCH con efectos persistidos diferentes. RNF-09 y RNF-10 conservan sus criterios transversales pendientes. [Evidencia](evidencias/f05/resultado.json) |

## Fase 06 · 28 de noviembre de 2026

Decisiones del agente principal dentro del [encargo P-MDD-06](PROMPTS.md#p-mdd-06--integración-del-piloto-estructural-de-inventory).

| ID | Decisión | Motivo y consecuencia |
| --- | --- | --- |
| D-06-01 | Partir de `e5b6e2b` y reconstruir Inventory original desde un worktree aislado. | El código funcional de Inventory coincide con V0. Para las pruebas se usan cinco contenedores, una imagen local de Auth fijada por ID y datos sintéticos. |
| D-06-02 | Integrar `availableStock`, `isLowStock` y los límites de DTO en sus consumidores existentes. | El modelo describe las reglas estructurales. SQL sigue garantizando saldo, unicidad, revisión y actualizaciones concurrentes, y conserva el filtro inclusivo para la lectura. |
| D-06-03 | Comparar el mismo oráculo HTTP y SQL antes y después, incluyendo efectos confirmados. | Los siete escenarios coincidieron y probaron nulabilidad, límites, reintentos, reservas y expiración. Los DTO aplican límites de entrada y los saldos acumulados siguen el dominio de PostgreSQL. |
| D-06-04 | Demostrar `le → lt` mediante una imagen independiente y conservar la consulta SQL como contraste. | Solo el evento de bajo stock varía en igualdad. La mutación verifica el papel causal del modelo y los hashes de M-01 y M-05. [Evidencia](evidencias/f06/resultado.json) |

## Fase 07 · 28 de noviembre de 2026

| ID | Decisión | Comprobación |
| --- | --- | --- |
| D-07-01 | Reutilizar el PIM, el perfil AMQP y los dos TS de F04. Mantener el tipo persistido como routing key para filas antiguas. | El contrato canónico coincide con el original. Pasaron ambos órdenes de despliegue. |
| D-07-02 | Congelar el oráculo contra las imágenes originales y probar con Auth real y dos sockets. | Se cotejaron la fila, el mensaje independiente de la cola observadora y la proyección autorizada, con rechazo y recuperación. |
| D-07-03 | Conservar los conteos de intentos del ensayo ordinario. Añadir un control temporal equivalente en las dos versiones. | Con el barrido de 15 s ambas tuvieron dos intentos. Se mantuvo el intervalo ordinario en el código y en la prueba principal. |
| D-07-04 | Cambiar únicamente el nombre lógico de la suscripción en una copia y construir las imágenes locales. | El broker mostró ambas colas derivadas y el productor conservó su contrato. Se retiraron los recursos de la copia. [Evidencia](evidencias/f07/README.md) |

## Fase 08 · 28 de noviembre de 2026

| ID | Decisión | Motivo y comprobación |
| --- | --- | --- |
| D-08-01 | Fijar V0 y la candidata antes de ejecutar pruebas. | Se conservó la referencia V0 y se exportó la candidata a un directorio desechable. El [registro](evidencias/v1/ejecuciones.json) conserva el commit base, los árboles y las invocaciones. |
| D-08-02 | Incluir en el contexto Docker web las nueve dependencias de tipos de las pruebas integradas. | El build inicial falló cuando Next.js comprobó importaciones a servicios excluidos. La [corrección](evidencias/v1/reproduccion/candidate-r2.diff) conserva el chequeo y el contenido que el Dockerfile copia a runtime. |
| D-08-03 | Reusar el gate original y sus fixtures. Dar al recorrido adicional un proyecto y puertos propios. | Los puertos históricos 3005 y 18000 estaban ocupados. La adaptación conserva aserciones y sincronización. Los proyectos de V0 y V1 tienen volúmenes, subredes y credenciales distintos. [Reproducción](evidencias/v1/README.md). |
| D-08-04 | Reutilizar las mutaciones históricas a partir de las huellas canónicas y el cotejo dirigido de consumidores. | El punto de decisión de M-03 conserva el cálculo, predicado y ruta de bajo stock. F07 añadió a ese consumidor el contrato de publicación. [Identidad](evidencias/v1/identidad-artefactos.json). |
| D-08-05 | Conservar la auditoría de dependencias fallida en ambas revisiones y mantener fuera de F08 la actualización de dependencias. | Los once lockfiles y los conteos de severidad coincidieron. El fallo preexistente bloquea el pipeline completo de CI. [V0](evidencias/v1/reportes/v0-dependency-security.json) · [V1](evidencias/v1/reportes/v1-dependency-security.json). |
| D-08-06 | Conservar el fallo de la confirmación visual de entrega y ejecutar por separado los casos que la serie omitió. | V0 y V1 guardaron `DELIVERED` versión 5. El componente idéntico en ambas revisiones oculta el acuse al quedar vacía la lista. Los dos casos restantes aprobaron con sus aserciones existentes. [Contraste](evidencias/v1/principal-entrega-comparacion.json). |

## Fase 08-B · 28 de noviembre de 2026

| ID | Decisión | Motivo y comprobación |
| --- | --- | --- |
| D-08B-01 | Fijar el árbol original evaluado como commit `9236355` y conservar su expediente en `3a84b99`. | La corrección de empaquetado es el único cambio de código entre F07 y el punto de control. V0 sigue en su referencia histórica. |
| D-08B-02 | Corregir el acuse en un commit de interfaz y reforzar la prueba en otro. | El estado de React conserva el mensaje. El subárbol del envío desaparecía con la lista vacía. La prueba conserva el texto esperado y espera HTTP 200 y el nuevo estado de la lista. [Evidencia previa](evidencias/v1/principal-entrega-comparacion.json). |
| D-08B-03 | Actualizar las entradas auditadas en sus familias mayores actuales. | La corrección de seguridad conserva el umbral de CI y la arquitectura. [Dependencias, avisos y verificación](evidencias/v1/cierre-08b/seguridad.md). |
| D-08B-04 | Ejecutar el gate oficial sin repetir la ventana de estabilidad y repetir la serie `principal` en otro stack. | El cambio afecta los once grafos de producción. La medición de 30 minutos queda asociada al árbol F08. [Ejecuciones](evidencias/v1/cierre-08b/ejecuciones.json). |
| D-08B-05 | Dejar el borrado de la copia de F08 como acción manual acotada. | La revisión automática volvió a rechazar su eliminación. Se cotejaron ruta, propietario, exportaciones, enlaces y referencias activas. [Inspección y comando](evidencias/v1/cierre-08b/limpieza.md). |
| D-08B-06 | Conservar el timeout de restitución y repetir los comandos originales con la misma revisión. | El paso pasó aislado. Se volvió a ejecutar el gate sin estabilidad para comprobar el orden completo después del fallo inicial. Se conservaron los límites de prueba, las políticas de RabbitMQ y las configuraciones versionadas. [Primer gate](evidencias/v1/cierre-08b/reportes/gate-primera-ejecucion.json) · [Expediente](evidencias/v1/cierre-08b/README.md). |
| D-08B-07 | Mantener el dictamen pendiente y dejar la corrección del consumidor de cancelación para autorización independiente. | La reconfirmación volvió a fallar. Se reprodujo en las tres revisiones la recepción previa a la asignación del canal y se observaron el saldo y la entrega sin ACK en el stack real. [Diagnóstico](VALIDACION_V1.md#incidencia-de-integración-y-contraste). |

## Fase 08-C · 28 de noviembre de 2026

| ID | Decisión | Motivo y comprobación |
| --- | --- | --- |
| D-08C-01 | Separar la corrección autorizada en una nueva rama desde F08-B y exigir la prueba real previa. | V0, candidato MDD y F08-B conservan sus revisiones. El laboratorio sincroniza la primera entrega sin cambiar los contratos ni los límites del gate. [Regresión preparada](evidencias/v1/cierre-08c/README.md#regresión-preparada). |
| D-08C-02 | Usar bloqueo de PostgreSQL y duplicados concurrentes para separar ACK, persistencia e idempotencia. | Una entrega sin ACK por sí sola no distingue la ausencia de transacción de una confirmación perdida después de escribir. El oráculo observa ambos estados. |
| D-08C-03 | Mantener el consumidor de partida durante el bloqueo del motor compartido. | Se detuvo la compilación de F08-C. Una exportación LF preserva el SHA-256 de F08-B. La reproducción obligatoria sigue pendiente. [Comandos y salidas](evidencias/v1/cierre-08c/ejecuciones.json). |
| D-08C-04 | Tras el reinicio, reproducir con broker real y conservar el intento con error de fixture. | El controlador devuelve HTTP 201 al cancelar. La aserción ajustada se usó en la ejecución anterior y posterior al cambio. La original dejó el saldo en seis y el mensaje sin ACK. [Regresión](evidencias/v1/cierre-08c/reanudacion/regression-before.json). |
| D-08C-05 | Pasar el canal al manejador y conservar el orden de persistencia y ACK. | El manejador ya puede recibir el primer mensaje antes de que `consume` resuelva. Las confirmaciones pertenecen al canal que recibió cada entrega. El cambio está aislado en `6ef0b35`. [Archivos y revisiones](evidencias/v1/cierre-08c/reanudacion/ejecuciones.json). |
| D-08C-06 | Reutilizar los lockfiles y las capas idénticas de F08-B, y limitar las compilaciones concurrentes. | Cotejo de locks de los paquetes reutilizados, exportación Git en LF y monitor de espacio con corte de 8 GiB. [Mediciones](evidencias/v1/cierre-08c/reanudacion/almacenamiento.json). |
| D-08C-07 | Reconfirmar la secuencia oficial una vez y conservar la primera salida 1. | Las dos corridas aprobaron el paso 12. El paso 13 pasó en la reconfirmación con p95 de 1.311 ms y el límite original de 3.000 ms. [Comparación](evidencias/v1/cierre-08c/reanudacion/contraste-gate.json). |

## Fase 09 · Bases y oráculos de testing

- La rama parte del cierre documental y aplica localmente los cuatro commits de mantenimiento con referencia al SHA de origen. Se verificó identidad fuera de docs/mdd con el árbol funcional de 6ef0b35. Se conservan todas las referencias previas. [Base](evidencias/f09/README.md#revisión-y-protección-del-proyecto)
- Para resolver la diferencia de node_modules sin modificar la instalación del usuario, se empleó una exportación de Git y npm ci desde caché en un directorio desechable. Validación del subagente y repetir con lockfiles tienen registros independientes. [Comandos](evidencias/f09/ejecuciones.json)
- Se reutilizó el gate oficial de F08-C, sus recorridos y el contraste de recuperación para el mismo contenido funcional. Las imágenes locales no coincidieron con las certificadas. Se cubrió la liquidación AMQP con tres regresiones deterministas de servicio y se mantuvieron como bloqueados los casos que requerían ese stack. [Evidencias](evidencias/f09/README.md)
- El oráculo de CRM toma como requisito provisional la obligatoriedad de la clave que especifica arquitectura. El caso falló en la frontera de servicio y la decisión sobre contrato o implementación corresponde al responsable. El error de aserción de cookies se registra como defecto de prueba. [Defectos](pruebas/REGISTRO_DEFECTOS.md)

## Fase 10 · Simulación aislada

- La rama parte de F09 y la aplicación se construye desde el árbol funcional exacto `6ef0b35`. Se reutilizan imágenes de infraestructura y capas de aplicaciones, con etiquetas propias. [Expediente](evidencias/simulacion-usuarios/README.md)
- F09-QA-A01 modifica únicamente el oráculo de Playwright. Los controles sintéticos de Chromium y el flujo real de cuentas corroboran la corrección en un commit independiente. [Informe](pruebas/SIMULACION_USUARIOS.md#aserción-de-cookies-y-defectos)
- Se combinaron suites existentes con guiones de brechas. Se conservaron los intentos previos y se contabilizaron los casos únicos de la corrida aplicable. [Resultados](pruebas/SIMULACION_USUARIOS.md#matriz-de-resultados-por-perfil)

## Fase 11 · 29 de noviembre de 2026

| ID | Decisión | Motivo y comprobación |
| --- | --- | --- |
| D-11-01 | Extraer mapeo de filas en Logistics en una rama desde F10. | La política de transición ya está en el módulo generado de F05. Las respuestas conservaban conversiones y un criterio de presencia repetido en tres caminos. Pricing e Inventory tenían una frontera de cambio más amplia. [Diseño previo](evidencias/f11/diseno-previo.md) |
| D-11-02 | Fijar seis oráculos de contrato y reusar dos recorridos de F10 y los 17 casos de Pick & Pack. | Combina comprobación estricta de objetos, guardias y escrituras simuladas con PostgreSQL, RabbitMQ y Chromium reales. [Ejecución](evidencias/f11/README.md) |
| D-11-03 | Restablecer las bases y el broker aislados para V2 y sustituir solo la imagen de Logistics. | Los demás IDs de imagen ejecutados coinciden. El cotejo incluye las marcas de los contenedores principales y las identidades de sus redes. [Docker](evidencias/f11/docker.json) |
| D-11-04 | Identificar V2 con un commit exclusivamente funcional y reservar el contraste integral para F12. | Las dos revisiones coincidieron en 219 valores. El historial conserva separados el ensayo previo, la implementación y el expediente. [Informe](refactorizacion/INFORME_REFACTORIZACION.md) |

## Fase 12 · Regresión y comparación integral

| ID | Decisión | Motivo y comprobación |
| --- | --- | --- |
| D-12-01 | Fijar tres revisiones principales y usar las comparativas históricas de los pilotos para aislar el MDD del mantenimiento. | F01 y F08-C identifican árboles y oráculos. F05–F07 conservan contrastes específicos y mutaciones. [Protocolo](evidencias/f12/PROTOCOLO.md) |
| D-12-02 | Ejecutar stacks por turno y conservar cada entorno principal. | Los montajes, redes y credenciales de ensayo son desechables. V1/V2 ejecutaron las mismas imágenes de apoyo. [Expediente](evidencias/f12/README.md) |
| D-12-03 | Instalar desde los locks de cada revisión. | La instalación principal presentaba entradas distintas del lock. El enlace temporal a la instalación V1 verificada sirvió para pruebas, pero Turbopack falló al resolverlo fuera de su raíz. V2 se construyó con una instalación física aislada. [Resultados](RESULTADOS_REGRESION.md) |
| D-12-04 | Retener el intento fallido de USR-01 y reintentar solo ese caso. | El segundo ensayo conservó el fixture y el oráculo. V0 y V1 conservaron sus campañas. [Matriz](evidencias/f12/MATRIZ_DIFERENCIAL.md) |
| D-12-05 | Cotejar píxeles sin máscara y conservar el acuse de V0 como diferencia. | La validación funcional y visual documenta formatos, cuentas, estados y efectos sin equiparar automáticamente todas las capturas. [Comparación](evidencias/f12/visual.json) |

## Fase 13 · Quality Gate

| ID | Decisión | Motivo y comprobación |
| --- | --- | --- |
| D-13-01 | Incorporar un job MDD y un job agregado al workflow actual. | Los jobs originales mantienen triggers, permisos, comandos y reportes. `needs` exige cuatro estados `success`. [Quality Gate](QUALITY_GATE.md) |
| D-13-02 | Verificar deriva antes de regenerar y cotejar Git tras M2M y M2T. | El pipeline conserva su semántica. Los fixtures verifican fail-fast, consistencia y códigos de salida. [Expediente](evidencias/f13/README.md) |
| D-13-03 | Fijar el código de CI en un commit y registrar su evaluación en el cierre. | Permite citar el SHA y árbol comprobados sin referencia circular y mantener la revisión funcional V2 identificable. [Acta](ACTA_CONTROL_CALIDAD.md) |
| D-13-04 | Aplicar la evidencia F12 a los mismos insumos y renovar la auditoría de producción. | Los locks y oráculos permanecen idénticos. La fuente de avisos cambia y el nuevo workflow requiere evidencia propia. [Aplicabilidad](evidencias/f13/README.md) |
| D-13-05 | Mantener el contrato de CRM como obligatorio y elevar la decisión al responsable. | El fallo reproducido con doble es aplicable por identidad de código. La ventana de Pick & Pack y los pendientes RNF-09/10 conservan sus alcances. [Matriz](MATRIZ_CONTROL_CALIDAD.md) · [Acta](ACTA_CONTROL_CALIDAD.md) |

## Fase 13-B · Corrección dirigida

| ID | Decisión | Motivo y comprobación |
| --- | --- | --- |
| D-13B-01 | Exigir una clave explícita en BFF y CRM. | Ambos puntos fabricaban una clave al recibir vacío o ausencia. Se reutilizó la respuesta de clave obligatoria empleada por Orders y se preservó el error de longitud de CRM y su traducción web. |
| D-13B-02 | Añadir casos a las suites estándar de CRM y web y ensayar HTTP con PostgreSQL aislado. | Los jobs requeridos del workflow detectan las dos reapariciones. El ensayo acotado comprobó cero transacciones ante rechazos, replay sin duplicados y outbox retenido. |
| D-13B-03 | Conservar el rechazo histórico y emitir dictamen de bloqueo para el mantenimiento. | QG-CR-01 aprueba. La certificación nueva completa, CI remoto y los pendientes de RNF-09/10 conservan su obligatoriedad. La aprobación humana queda pendiente. |

[Ejecuciones](evidencias/f13/cierre-13b/README.md) · [Acta](ACTA_CONTROL_CALIDAD.md#reevaluación-f13-b).

## Decisiones de Fase 14

| ID | Decisión | Fundamento comprobable |
| --- | --- | --- |
| D-14-01 | Consolidar desde `0fc406b` exclusivamente en documentación y abrir una rama local. | Mandato de preservación del [encargo F14](evidencias/f14/prompt-recibido.md), con cotejo de Git. |
| D-14-02 | Conservar identidades y denominadores de V0, candidato, V1, V2 y mantenimiento. | La evidencia F12 y F13-B cubre revisiones y controles diferentes. [Comparación](INFORME_FINAL.md#21-comparación-v0-candidato-v1-v2-y-mantenimiento) |
| D-14-03 | Reutilizar diagramas y capturas, con flujo de transformación en Mermaid y una demostración de 18 minutos adaptable. | La reconstrucción del flujo se apoya en archivos existentes y protocolos reproducibles. [Guía](GUIA_DEMOSTRACION.md) |
| D-14-04 | Preservar evidencias adversas y registrar riesgos antes de cualquier publicación. | Rutas locales y metadatos heredados conservados para tratamiento bajo decisión humana. [Revisión](REVISION_PUBLICACION.md) |
| D-14-05 | Entregar a F15 una entrada de auditoría con criterios pendientes y discrepancias aparentes. | El dictamen F13-B y la aprobación humana conservan su estado. [Entrada](ENTRADA_AUDITORIA_F15.md) |

## F15 · Decisiones de auditoría

- Identificar el software por `ffd2687`, V2 histórica por `8495031` y la documentación de entrada por `58c6897`. La identidad de archivos permite trasladar evidencia solo en su alcance.
- Aceptar pruebas de sensibilidad a mutaciones históricas tras triangular modelo, hash, prueba actual y salida real archivada. Preservar el doble predicado SQL/TS y la carrera del tablero como hallazgos.
- Mantener AC-10 y AC-12 parciales y los tres dictámenes independientes. La entrega universitaria puede apoyarse en los expedientes locales. La publicación y autorización técnica conservan condiciones propias. [Informe](AUDITORIA_FINAL.md)
