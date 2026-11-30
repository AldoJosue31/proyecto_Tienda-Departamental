# Bitácora del proyecto MDD

## Ejecución MDD-00-01

**Fecha** 27 de noviembre de 2026, Ciudad de México. **Fase** 00, preparación. **Ejecutor** agente principal de Codex. **Subagentes ejecutados** 0. **Encargo** [P-MDD-00](PROMPTS.md#p-mdd-00--preparación). **Antecedente** [P-AUD-01](PROMPTS.md#p-aud-01--auditoría-técnica-original). **Decisiones** [D-00-01 a D-00-07](DECISIONES.md).

| Acción o comando | Resultado observado |
| --- | --- |
| `git status --short --branch`, `git status --porcelain=v1 --untracked-files=all`, `git diff --stat` y `git diff --cached --stat` | Éxito. Inicio en `main`, alineada con su referencia local `origin/main`. El único cambio visible era la auditoría sin seguimiento. Índice y diff de archivos versionados vacíos. |
| `git log -6 --format='%h %s'`, `git worktree list` y `git branch --list feature/desarrollo-basado-en-modelos` | Éxito. El checkout existente estaba en el merge `fc297e3` y la rama solicitada no existía localmente. |
| `git rev-parse HEAD 'HEAD^{tree}' main 'main^{tree}'` | Éxito. Coinciden ambos pares commit/árbol, registrados en [Estado](ESTADO_PROYECTO.md#identidad-de-v0). |
| Lectura de `AGENTS.md`, `README.md`, `AUDITORIA_TECNICA.md` y referencias de arquitectura, Inventory, pruebas y recuperación. | Se utilizaron los hallazgos previos para fijar insumos y criterios. También se consultaron las guías locales de estructura y pruebas de Next.js y su generador de reglas. |
| `git switch -c feature/desarrollo-basado-en-modelos` | Primer intento con código 128 porque el entorno restringía la escritura en `.git`. Reintento con permiso ampliado, código 0. La rama se activó desde V0 y la auditoría siguió sin seguimiento. |
| Codex `list_threads` y `read_thread` | Se localizó el chat de auditoría. La primera lectura usó límites fuera del rango admitido. Con límites válidos se recuperó el mensaje original, y se consultó el mensaje de Fase 00 para registrar ambos textos. |
| `mkdir -p docs/mdd` y escritura de los Markdown | Éxito. Se crearon los siete documentos solicitados y se añadieron catorce reglas a `AGENTS.md` fuera del bloque gestionado por Next.js. |
| `git hash-object AUDITORIA_TECNICA.md` y `shasum -a 256 AUDITORIA_TECNICA.md` | Éxito. Blob local inicial `bca2f12592508caa0cc58c055c14735666f05422`. La conservación al cierre se coteja con el SHA-256 del [estado del proyecto](ESTADO_PROYECTO.md#identidad-de-v0). |
| `python3 -` (cotejo documental y de Git) y `git diff --check` | Código 0. Se comprobaron la rama, el commit y árbol V0, la huella de la auditoría, las rutas del diff y el índice vacío. Se verificaron siete documentos, el bloque original de Next.js, catorce reglas, dieciséis fases, doce requisitos académicos, la fidelidad de los dos prompts y 69 referencias locales. |

### Alcance de la ejecución

Fase 00 es documental. La línea base de ejecución, compilación y pruebas queda pendiente de Fase 01. Los resultados que se citan del informe previo son históricos. No se ejecutaron suites, Docker, migraciones, operaciones sobre datos ni despliegues en esta fase. No hubo stash, reset, commit, push o merge. Las comprobaciones de cierre se limitan a Git e integridad documental.

### Registro para futuras fases

Anotar fecha, fase, SHA y árbol de entrada, perfil del entorno, prompt, ejecutores reales, comandos con códigos de salida, resultados, bloqueos, decisiones y revisión de cierre. Guardar salidas extensas en archivos sanitizados y enlazar su ubicación y huella cuando aplique. Mantener fuera del registro secretos, identificadores personales y enlaces de alta.

## Ejecución MDD-01-01

**Fecha** 27 de noviembre de 2026, Ciudad de México. **Fase** 01, línea base V0. **Ejecutor** agente principal de Codex. **Subagentes ejecutados** 0. **Encargo** [P-MDD-01](PROMPTS.md#p-mdd-01--establecimiento-de-la-línea-base-v0). **Evidencia** [informe V0](evidencias/v0/README.md), [procedimiento](evidencias/v0/PROCEDIMIENTO.md) y [registro por comando](evidencias/v0/ejecuciones.json).

| Acción | Resultado |
| --- | --- |
| Exportar V0 por SHA con `git archive` y cotejar los blobs de la copia antes de las pruebas de stack. | Commit `fc297e3c514cd2f0134bfc637f2a018aa6565f75` y árbol `abf1f8b5b6d6940bf5f6999b59a99a5a15783437`. 829/829 blobs idénticos antes de los preparadores de integración. |
| Instalar con los once lockfiles y verificar web y servicios. | 364/364 pruebas aprobadas ahora (144 web y 220 servicios). Lint, tipos y compilación aprobados en los 11 paquetes. Turbopack y loopback aprobados al primer intento. El total histórico coincide y conserva su procedencia. |
| Ejecutar `node scripts/setup-integration.mjs`, validar Compose y construir imágenes. | Seis validaciones de configuración y doce imágenes aprobadas. Se usaron credenciales sintéticas generadas en la copia, volúmenes y redes de proyecto, puertos de loopback y Mailpit. |
| Arrancar el proyecto `departamental-five-phases`. | Primer intento con código 1 por RabbitMQ sin salud. Se observó `eacces` de su cookie Erlang y el reinicio automático recuperó la salud del broker. Se conservó el primer resultado y se repitió el arranque. |
| Repetir `docker compose up`, cotejar el aislamiento y consultar gateway, web y Mailpit. | Código 0 en el arranque. 24 contenedores verificados y HTTP 200 en las tres consultas. |
| Ejecutar `npm run certify:release` con el SHA de V0. | Código 0, 14/14 pasos. Playwright `accounts` 5/5, `phases-four-six` 4/4 y `phases-seven` 6/6. Estabilidad de 30 minutos con 1,080 solicitudes, cero errores y p95 de 29 ms. |
| Preparar y lanzar el segundo proyecto `mdd-v0-principal`. | Pool de redes agotado en el primer arranque. Se retiró el stack de certificación y el arranque siguiente aprobó con el mismo overlay. El cotejo de credenciales se repitió al corregir un recuento fijo del verificador auxiliar. Confirmó 26 valores privados distintos y permisos `0600`. |
| Preparar el fixture con el adaptador temporal y ejecutar `playwright.principal.config.ts` dos veces, cada una con volúmenes y datos nuevos. | El preparador aprobó. Las dos ejecuciones devolvieron 1, con tres casos aprobados, uno fallido y tres omitidos por el modo serial. Se reprodujo HTTP 409 al iniciar empaque donde el caso esperaba 200. Se registraron ambos resultados. |
| Cotejar integridad y retirar los recursos desechables. | Se conservaron logs sanitizados, resultados por revisión y tres capturas. La verificación confirmó código V0 y recursos principales preservados. La ejecución se limitó a Fase 01. |

Se verificaron las huellas del paquete de evidencia, los conteos de los 104 comandos registrados y 18 reportes actualizados, los enlaces, la transcripción del prompt y la ausencia de credenciales generadas en los logs exportados. `git diff --check` aprobó y la huella de la auditoría original coincide con la registrada en Fase 00.

## Ejecución MDD-02-01

**Fecha** 27 de noviembre de 2026, Ciudad de México. **Ejecutor** agente principal de Codex, sin subagentes. **Encargo** [P-MDD-02](PROMPTS.md#p-mdd-02--modelado-funcional-estructural-y-arquitectónico). **Salida** [catálogo](../../models/uml/README.md) e [informe](MODELADO_UML.md).

| Acción | Resultado observado |
| --- | --- |
| `git status --short --branch`, `git branch -avv`, `git log` y `git switch -c feature/mdd-fase-02-modelado`. | Árbol inicial limpio. Rama creada desde `0604c20ad27a9c3b999f953e146fee71154f5c62`, árbol `3c01a0606bdd5421888a6c0c72e888218ec067ed`. `main` en `34ebd81` y `origin/main` en `fc297e3`. |
| Comparar recursos de entrada y expediente de V0. | 125 archivos en el expediente, con tres SHA-256 de capturas verificados. El blob de auditoría y la copia con LF reproducen la huella de Fase 00. La copia de Windows difiere en sus finales CRLF. |
| `docker ps` en modo de lectura. | 24 contenedores del proyecto `web` en ejecución con estado healthy en la consulta inicial, incluidos los 10 servicios, las nueve bases y Mailpit. |
| Revisar OOXML de la memoria, sus 11 figuras, fuentes Mermaid anteriores, migraciones, controladores, servicios y contratos. | Fuente de cada modelo registrada. Figuras 8 y 9 reutilizadas en forma editable. Las discrepancias detectadas constan en el informe. |
| `java -jar … -charset UTF-8 -checkonly` y `-tsvg`; `mmdc -p … -i … -o …`. | Tras corregir sintaxis de la máquina de estados, validación PlantUML y render con salida 0 para los 40 archivos. Mermaid CLI renderizó el contexto con salida 0. Se abrieron los 41 SVG en Chrome y se revisaron capturas de las vistas, incluidas las versiones corregidas. |
| Cotejar ER con `CREATE TABLE` y `ALTER TABLE` mediante lectura estática y comparación local de metadatos. | Nueve bases, 61 tablas, 519 columnas y 30 claves foráneas locales conciliadas. |
| Cotejar fuentes, referencias y alcance con Git. | `git diff --check` aprobado. Se verificaron 442 enlaces locales, 41 IDs y trazas, y la cobertura de RF-01 a RF-17. Los cambios de trabajo se limitan a `models/uml/` y `docs/mdd/`. La comparación de las fuentes funcionales con V0 y HEAD devuelve 0. |

La suite adicional de Fase 01 mantiene su 409 en Pick & Pack. Las pruebas existentes se enlazaron sin ejecutar de nuevo las suites del producto. Los renderizadores se prepararon en el directorio temporal de Windows. Los cambios permanecen locales, sin commit, push ni merge. La definición de PIM y PSM requiere el inicio de Fase 03.

## Ejecución MDD-03-01

**Fecha** 28 de noviembre de 2026, Ciudad de México. **Ejecutor** agente principal de Codex, sin subagentes. [Encargo P-MDD-03](PROMPTS.md#p-mdd-03--diseño-de-la-infraestructura-mdd) · [Arquitectura entregada](ARQUITECTURA_MDD.md)

| Acción o comando | Resultado observado |
| --- | --- |
| `git status --short --branch --untracked-files=all` y `git log` | Se localizó la raíz Git en `web/`. F02 estaba en `feature/mdd-fase-02-modelado` desde `0604c20`. Se identificaron seis documentos modificados y 90 archivos nuevos. |
| `git diff -U0`, inventario y revisión local con Node del texto añadido y archivos nuevos | Los cambios correspondían a F02. El cribado de claves privadas, tokens, asignaciones de credenciales, URI con contraseña, correos, rutas de usuario e imágenes embebidas no arrojó coincidencias. |
| `git add --` con rutas explícitas, `git diff --cached --shortstat` y `git diff --cached --check` | 96 archivos del modelado. El control de espacios devolvió 1 por una línea vacía final en el índice UML y espacios finales en CL-02 y SEQ-06. Se preservaron los tres tal como se recibieron. |
| `git commit` y `git switch -c feature/mdd-fase-03-arquitectura` | Punto de control local `7d772a9` en la rama F02. La rama F03 partió con árbol limpio desde ese commit. |
| Lectura con `rg` y `Get-Content` | Se contrastaron las tres fichas y modelos con las funciones de decisión, DTO, SQL local, outbox, binding, gateway, herramientas npm y registros V0 pertinentes. Se consultó el caso de navegador del 409. |
| Revisión documental local con Node (JSON.parse, assert y rutas de archivo) | Se comprobaron 17 secciones, seis JSON completos, correspondencia de IDs de los tres pares, aristas/hitos, límites, claves y destinos de bindings, cinco comandos especificados y los 20 apartados del prompt. Se cotejó la existencia de las 41 parejas UML/SVG. Este control opera sobre los ejemplos de diseño. |
| `git diff --cached --check`, `git diff --cached --name-status` y cotejo contra `7d772a9` | Control de espacios de F03 aprobado. Un documento nuevo y seis actualizados. Diff vacío fuera de `docs/mdd/`. Se cotejó además el texto íntegro del prompt normalizado con el mensaje original. |

El resultado de esta ejecución es documentación de fase 03. El 409 sigue abierto, RNF-09 requiere aprobación y medición y RNF-10 requiere revisiones candidatas. Las suites, los contenedores, la base de datos y la implementación funcional quedaron fuera de esta ejecución.

## Ejecución MDD-04-01

**Fecha** 28 de noviembre de 2026, Ciudad de México. **Ejecutor** agente principal de Codex, sin subagentes. [Encargo P-MDD-04](PROMPTS.md#p-mdd-04--implementación-de-la-infraestructura-mdd) · [Guía de infraestructura](INFRAESTRUCTURA_MDD.md)

| Acción o comando | Resultado observado |
| --- | --- |
| `git status --short --branch`, `git show -s`, `git switch -c feature/mdd-fase-04-generadores` y `git merge-base --is-ancestor` | Ámbito Git en `web/`. Árbol inicial limpio en `0ba49d9`. Rama creada y ambos puntos de control confirmados con código 0. |
| `npm run mdd:validate`, `npm run mdd:transform`, `npm run mdd:generate`, `npm run mdd:check`, `npm run mdd:test` | Cinco códigos 0 en la verificación final. Seis modelos validados, tres PSM y cuatro TS reproducidos, 89/89 pruebas MDD en cuatro archivos y typecheck dedicado aprobado. |
| Repetición de `mdd:transform` y `mdd:generate`, y `mdd:check` desde copia limpia del índice con `core.autocrlf=true` | Códigos 0. Coincidieron los siete hashes de la primera generación, la segunda y la copia limpia. |
| `mdd:check` con deriva y pruebas de mutación de los tres pilotos | Código 1 esperado, cinco diferencias en la copia alterada y hashes en disco intactos. Los tres PIM mutados temporalmente cambiaron cada PSM y su TS correspondiente. También se verificaron conflicto de propiedad, exclusión mutua, fallo de preparación y restauración de lote. |
| ESLint de infraestructura y de los tres paquetes, `tsc` de la raíz y typecheck y build de Inventory, Logistics y Realtime | Códigos 0. Los builds emitieron en temporal JavaScript y declaraciones de los cuatro módulos. La prueba dirigida del consumidor Realtime V0 aprobó 1/1. |

[Registro sanitizado con comandos y salidas](evidencias/f04/37b47e363a2142b6eec9e88261beeec88fb6cf2a/verificaciones.log) · [Resultado identificado por SHA del árbol evaluado](evidencias/f04/37b47e363a2142b6eec9e88261beeec88fb6cf2a/resultado.json)

F04 conserva los adaptadores de V0 y sus puntos de publicación y consumo. El HTTP 409 sigue abierto como puerta previa a F05. RNF-09 requiere aprobación y medición, y RNF-10 requiere comparar las revisiones candidatas.

## Ejecución MDD-05-01

**Fecha** 28 de noviembre de 2026, Ciudad de México. **Ejecutor** agente principal de Codex, sin subagentes. [Encargo P-MDD-05](PROMPTS.md#p-mdd-05--integración-del-piloto-pick--pack) · [Piloto M-01](PILOTO_M01_PICK_PACK.md)

| Acción o comando | Resultado observado |
| --- | --- |
| `git status`, `git switch -c feature/mdd-fase-05-pick-pack 8e31fdc`, `git worktree add --detach … fc297e3` | Árbol F04 limpio y ancestro verificado. Se creó la rama local y una copia exacta de V0 fuera de la raíz del proyecto. |
| `docker compose config/build/up` y Playwright del caso original con instrumentación | Compose aislado aprobado. El subconjunto histórico produjo 3/4 y código 1 por HTTP 409. El navegador envió versión 1 mientras la asignación persistía 2. El reenvío directo devolvió `SHIPMENT_VERSION_CONFLICT` y el cotejo SQL confirmó ausencia de efectos del rechazo. |
| Repetición histórica sincronizada y pruebas previas a la integración | 4/4 en el subconjunto histórico sincronizado de V0 y 2/2 en Playwright dirigido. Vitest de Logistics 35/35, con 17 casos nuevos. En la preparación del oráculo se cotejó que el POST de cancelación por la web responde 201. |
| `npm run mdd:validate`, `mdd:transform`, `mdd:generate`, `mdd:check`, `mdd:test` | Todos con código 0, 89/89 pruebas MDD, artefactos canónicos identificados por hash. |
| Lint, typecheck, build, Vitest y Playwright dirigidos del candidato | Todos con código 0. Logistics 35/35 y Playwright 2/2. Los dos informes de persistencia normalizados fueron idénticos antes y después. |
| Mutación temporal de PP-T02 y ensayos HTTP con imágenes canónica y mutada | Ambos ensayos aprobaron. El flujo canónico devolvió 200 y SHIPPED/4. El mutado devolvió 409 por arista inválida y mantuvo PACKING/3. `mdd:check` canónico final devolvió 0. |
| `docker compose -p mdd-f05-pick-pack … down --volumes` y verificación por etiquetas | Código 0. Los 24 contenedores, 22 redes y 11 volúmenes aislados quedaron retirados. Los 24 IDs y estados de contenedores principales coincidieron con el inventario inicial. |

La comparación se limita al piloto y a los recorridos ejecutados. F06 empieza por M-03 cuando se autorice. [Comandos y códigos](evidencias/f05/logs/verificaciones.log) · [Resultados](evidencias/f05/resultado.json)

## Ejecución MDD-06-01

**Fecha** 28 de noviembre de 2026, Ciudad de México. **Ejecutor** agente principal de Codex, sin subagentes. [Encargo P-MDD-06](PROMPTS.md#p-mdd-06--integración-del-piloto-estructural-de-inventory) · [Piloto M-03](PILOTO_M03_INVENTORY.md)

| Acción o comando | Resultado observado |
| --- | --- |
| `git status`, `git switch -c feature/mdd-fase-06-inventory e5b6e2b` y worktree separado | Árbol F05 limpio y referencia preservada. Se construyó Inventory original desde la copia de `e5b6e2b`. |
| Compose aislado y `npm test` de Inventory original | Auth, Inventory, PostgreSQL y RabbitMQ se levantaron en cinco contenedores. Tras ajustar el intervalo del barrido y el enlace loopback del entorno de prueba, Compose devolvió 0. Vitest 13/13. |
| Suite `inventory.mjs baseline` | 7/7 escenarios antes de modificar el servicio. La matriz de siete filas cruzó SQL real, HTTP, módulo compilado y efectos publicados. Se registró el hash del oráculo antes del cambio. |
| Cinco comandos MDD, Vitest, lint, typecheck y build de Inventory integrado | Los cinco comandos terminaron con código 0. MDD aprobó 89/89. Inventory aprobó 13/13 y las verificaciones del paquete. |
| Suite `inventory.mjs candidate` y comparación de los objetos `cases` | 7/7 con las mismas expectativas. Los siete registros normalizados fueron iguales a la línea base. Hubo paridad incluso para límites, carrera, expiración, deduplicación y revisión segura. |
| Mutación controlada `le → lt` y ensayos `canonical` y `mutated` | Éxito de las cuatro etapas de generación temporal y de ambos ensayos HTTP. En igualdad, `inventory.low-stock.v1` pasó de uno a cero. Se comprobó la permanencia del cambio de stock y la consulta SQL inclusiva. |
| `mdd:check` final y cierre de Compose | Código 0. Se retiraron los cinco contenedores, tres volúmenes, seis redes y etiquetas temporales de F06. La verificación conservó los 24 contenedores, 11 volúmenes y 22 redes del proyecto principal. |

No se observó una incidencia funcional preexistente en los escenarios ejecutados. La comparación se limita a M-03 y conserva los pendientes transversales. [Comandos y códigos de salida](evidencias/f06/logs/verificaciones.log) · [Resultados](evidencias/f06/resultado.json)

## Ejecución MDD-07-01

28 de noviembre de 2026, Ciudad de México. Agente principal, desde `d8083ea`, con árbol limpio. [Encargo](PROMPTS.md#p-mdd-07--inventory-rabbitmq-y-realtime)

Se ejecutó la caracterización en las imágenes F06 antes de integrar M-05. Se conectaron los cinco adaptadores y se repitió el mismo oráculo contra imágenes F07 y dos pares mixtos. Se conservaron los tres fallos de inspección estática y se actualizaron sus referencias a los contratos. Inventory obtuvo 13/13 y Realtime 16/16 antes y después. MDD pasó de 89 pruebas existentes a 91 aprobadas. Lint, tipos y compilaciones independientes aprobaron.

La variación de tres a dos intentos con el barrido de 1 s quedó registrada. Con el control de 15 s ambas versiones publicaron al segundo intento y el diferencial quedó vacío. La mutación cambió las dos colas en el broker y llegó a los dos sockets. Se retiraron los recursos temporales, las seis etiquetas y la copia con secretos sintéticos. El inventario Docker principal y la huella SQL de Inventory coincidieron con la toma inicial. [Informe](PILOTO_M05_RABBITMQ_REALTIME.md) · [Comandos y códigos](evidencias/f07/verificaciones.log)

## Ejecución MDD-08-01

28 de noviembre de 2026, Ciudad de México. El agente principal ejecutó pruebas, corrección y aislamiento Docker. `comparacion` cotejó fuentes, mutaciones y huellas. `principal` preparó el auxiliar de fixtures y los overlays desechables. [Encargo y delegaciones](PROMPTS.md#p-mdd-08--validación-integral-de-v1).

| Verificación | Resultado |
| --- | --- |
| Git y protección | Se creó la rama local F08 desde `5c65a41f3ac7e6525b5f5a77033e2007c44a9d28`, con árbol `3a2de582e9b75ec855f4427e72d8bf1128b9bc04`. Se preservó V0 `fc297e3c514cd2f0134bfc637f2a018aa6565f75`. El índice temporal identificó el árbol corregido `f2c576d69df7752fe175dbeb5cd6c1995d6563fe`. |
| Pruebas locales | Los cinco comandos MDD aprobaron y las regeneraciones mantuvieron las huellas. MDD 91/91, web 235/235 y servicios 237/237. Lint, tipos y builds aprobaron en once paquetes. Se preservaron los dos timeouts iniciales del caso CLI. |
| Corrección | El build Docker web inicial falló con importaciones de servicios excluidas por `.dockerignore`. Se agregaron nueve excepciones exactas y el build original aprobó. |
| Integración | Seis perfiles Compose, 24 contenedores sanos, topología de RabbitMQ verificada y 14/14 pasos del gate. El ensayo de 30 minutos registró 1.080 solicitudes, cero errores y p95 52 ms. |
| Navegador y pilotos | El gate aprobó 15/15 y M-01 dirigido 2/2. Inventory aprobó 7/7 en el stack integral con igualdad de resultados F06. Las 12 ventas en el tablero dieron p95 de 1.057 ms. La serie `principal` reprodujo el mismo fallo visual de entrega en V0/V1 y los dos casos omitidos aprobaron por separado en ambas. |
| Aislamiento | Se retiraron los tres proyectos de la fase y sus 16 etiquetas temporales. Coincidieron los 24 contenedores, 11 volúmenes y 22 redes principales, además de las tres redes integradas. |
| Dictamen | **V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.** La auditoría de CI dio salida 1 con cifras iguales en V0/V1. El fallo visual preexistente conserva abierta la serie completa de E2E. Los cambios quedan locales sin commit. |

[Informe V1](VALIDACION_V1.md) · [Comandos, códigos y revisiones](evidencias/v1/ejecuciones.json) · [Comparación con V0](evidencias/v1/MATRIZ_V0_V1.md).

## Ejecución MDD-08B-01

28 de noviembre de 2026, Ciudad de México. El agente principal recuperó el estado de la sesión interrumpida, las salidas registradas y la copia de trabajo. La interrupción dejó fijados el punto de control `9236355` y los commits de interfaz y Playwright `6ce91ac` y `a28c415`. La reanudación conservó esos commits, archivó el expediente original en `3a84b99` y completó el cambio de seguridad y las verificaciones. No se delegaron tareas en F08-B.

| Verificación | Resultado |
| --- | --- |
| Revisiones | V0 conservada. Se evaluó el mantenimiento `33afcb6c275a9d9f88ca30ebbc2090575058d413` con árbol `9a954a634c5e92c7a3c478154c19a636d89379e0` desde una exportación Git. |
| Auditoría | V0 aislada 0/11 y salida 1. Mantenimiento 11/11 y salida 0. Los avisos de desarrollo quedaron en el inventario informativo. |
| Acuse de entrega | Se reprodujo el desmontaje del mensaje con el componente original de V0 y del candidato. Commits separados para conservar el acuse y reforzar la sincronización del caso. |
| Playwright `principal` | Serie original completa 7/7 con Kong. Acuse visible tras vaciarse la lista. PostgreSQL confirmó `DELIVERED`, versión 5 y fecha registrada. |
| Host y MDD | 472/472 en total, incluidos 91/91 MDD. Lint, tipos y compilación 11/11. El caso CLI aprobó al repetir la suite web sin las compilaciones concurrentes. Los archivos MDD coinciden con el punto de control. |
| Docker | 12 imágenes construidas y 24 contenedores del stack de integración. Catalog quedó sano en el reintento del arranque original. |
| Gate y Playwright | Dos corridas completas con salida 1 en el paso 12, con 11/13 pasos aprobados por corrida. El paso API pasó 9/9 aislado y las tres suites de navegador sumaron 15/15 entre las corridas. Se preservó la corrida de estabilidad de F08 para su propio árbol. |
| Diagnóstico del nuevo bloqueo | Orders confirmó el evento y Logistics conservó `CANCELLED`. Inventory mantuvo 6 unidades, con un mensaje sin ACK. El consumidor exacto de las tres revisiones reproduce la pérdida del callback temprano. |
| Cierre | **V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.** Se retiraron los recursos Docker aislados y el worktree. Coincidieron 24 contenedores, 11 volúmenes y 22 redes principales. El consumidor de cancelación requiere una corrección independiente autorizada. |

[Encargo y reanudación](PROMPTS.md) · [Expediente F08-B](evidencias/v1/cierre-08b/README.md).

## Ejecución MDD-08C-01

28 de noviembre de 2026, Ciudad de México. Se creó `maintenance/mdd-fase-08c-concurrencia` desde `33afcb6`. Se conservaron V0, el punto de control MDD y los expedientes previos. No se delegaron tareas.

| Verificación | Resultado |
| --- | --- |
| Diagnóstico | Se cotejaron el callback, la restitución transaccional, la deduplicación y las evidencias del evento publicado, la entrega sin ACK y el saldo sin restituir. Se conservó la diferencia observada entre el gate completo y el paso 12 aislado. |
| Regresión previa | Se preparó una barrera con una entrega real y un bloqueo SQL de fila. La configuración Compose y la sintaxis pasaron. La prueba real quedó bloqueada antes de arrancar el proyecto de pruebas. |
| Entorno | Se detuvo la compilación propia al agotarse el espacio en C:. Tras recuperar espacio, Docker Desktop continuó detenido y los endpoints devolvieron HTTP 503. Queda pendiente cotejar en vivo el inventario final. |
| Dictamen | **V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.** El consumidor permanece idéntico a F08-B. Aún se requieren regresión previa real, corrección independiente, repeticiones dirigidas y un gate oficial continuo. |

[Encargo F08-C](evidencias/v1/cierre-08c/prompt-recibido.md) · [Ejecuciones](evidencias/v1/cierre-08c/ejecuciones.json).

## Reanudación MDD-08C-02

29 de noviembre de 2026, Ciudad de México. El motor Docker volvió a responder después del reinicio del usuario. Se conservaron los 24 IDs de contenedor, 11 volúmenes y 22 IDs de redes principales. El contenedor SMTP principal se encontró detenido al comenzar. La reanudación usó el Mailpit aislado y verificó el almacenamiento durante ambos builds.

| Verificación | Resultado |
| --- | --- |
| Regresión anterior | Con entrega temprana registrada y publicación confirmada, el consumidor original dejó 6/7 unidades, un mensaje sin ACK y ningún efecto de restitución. Logistics conservó `CANCELLED` y HTTP 409. |
| Corrección | Commit `6ef0b35` en `maintenance/mdd-fase-08c-concurrencia`. El callback usa el canal que entregó el mensaje. |
| Regresión posterior | 3/3. Tres mensajes sin ACK mientras la transacción esperaba. Después hubo siete unidades, cero reservas activas, un único movimiento y cero pendientes, incluidos los duplicados. |
| Host | Inventory 13/13, Orders 23/23 y Logistics 35/35. Lint, tipos y builds afectados aprobados. Contratos 7/7, MDD 91/91, auditoría 11/11 y 12 imágenes de referencia más el rebuild de Inventory. |
| Gate | Primera corrida 12/13 con el fallo de latencia del paso 13. Segunda corrida 13/13, paso 12 con 9/9, paso 13 con 6/6 y Playwright total 15/15 en una ejecución. p95 de 1.311 ms para 12 ventas. |
| Cierre | **V1 VALIDADA** en `6ef0b35`. Se retiraron los recursos aislados y se verificaron las identidades de 24 contenedores, 11 volúmenes y 22 redes principales. F09 conserva su autorización separada. |

[Encargo de reanudación](evidencias/v1/cierre-08c/prompt-reanudacion.md) · [Ejecuciones](evidencias/v1/cierre-08c/reanudacion/ejecuciones.json).

## Ejecución MDD-09-01

**Fecha** 29 de noviembre de 2026, Ciudad de México. **Rama** feature/mdd-fase-09-testing. **Base de ejecución** fbd932c, descendiente de 2bc83a3 con las cuatro revisiones funcionales de mantenimiento aplicadas por cherry-pick. El contenido fuera de docs/mdd coincide con 6ef0b35 antes de añadir las pruebas.

Se inventariaron 472 casos automatizados locales previos, incluidos los 364 de V0, 91 MDD y 17 de caracterización. Se añadieron tres pruebas independientes de liquidación AMQP. Las suites con lockfiles fijados aprobaron 475/475, incluidos 240 de servicios, 226 Vitest web y 9 node:test. La corrida aislada de tres casos nuevos, los 7 contratos y los 79 casos ejecutados primero por el agente se conservan como evidencias solapadas. Playwright se inventarió por configuración y evidencia de V1. El listado de phases-seven requiere stack activo y no se contabiliza como ejecución de casos.

El catálogo registra 53 casos, 37 ejecutados con 35 aprobados y 2 fallidos, 9 bloqueados y 7 no ejecutados. Los hallazgos son un error de aserción de cookies y una discrepancia contractual de Idempotency-Key reproducida con un doble sin efectos persistidos. Los once perfiles quedan preparados. Docker fue inspeccionado sin modificar el entorno principal. La evidencia completa incluye rutas, códigos y estado del disco. [Plan](pruebas/PLAN_PRUEBAS.md) · [Agente](pruebas/INFORME_AGENTE_TESTER.md) · [Defectos](pruebas/REGISTRO_DEFECTOS.md) · [Ejecuciones](evidencias/f09/README.md)

## Ejecución MDD-10-01

29 de noviembre de 2026, Ciudad de México. Se aisló un Compose con 24 contenedores desde `6ef0b35`, se aplicó el ensayo corregido de cookies y se ejecutaron los perfiles con Chromium. La reconfirmación del stack resolvió el arranque de RabbitMQ y las verificaciones de reparto y sesión aprobaron tras esperar señales reales. Se conservaron 13 imágenes, comandos, resultados y comparativa Docker. El entorno principal coincidió en el cotejo final. [Expediente](evidencias/simulacion-usuarios/README.md)

## Ejecución MDD-11-01

29 de noviembre de 2026, Ciudad de México. La base F10 `c47d84f` coincidió con el código productivo de V1 `6ef0b35`. Antes de editar se aprobó la suite local dirigida y se levantó un Compose aislado de 22 contenedores para dos recorridos Chromium. Se caracterizaron las formas de respuesta y privacidad de Logistics en seis casos adicionales. La extracción redujo de tres a un control de presencia de ubicación y de 100 a 96 decisiones en todo el alcance medido. Después de reconstruir solo Logistics para V2 se repitieron las mismas pruebas y coincidieron 219 valores. Se retiraron los recursos temporales y el cotejo de contenedores, volúmenes y redes principales coincidió. V2 candidata quedó en `8495031c2620f4800839f443d1347218b335cce1`. [Informe](refactorizacion/INFORME_REFACTORIZACION.md) · [Expediente](evidencias/f11/README.md)

## Ejecución MDD-12-01

29 de noviembre de 2026, Ciudad de México. Se ejecutaron tres copias en secuencia y se conservaron las ejecuciones válidas de V0/V1 al reanudar. V2 completó los lockfiles y el arranque aislado, aprobó los 481 casos de paquetes y los 13 pasos del gate. La campaña común terminó 6/6 por revisión. El único reintento de caso común fue USR-01 en V2. El diferencial de 233 valores confirma V1/V2 y distingue el acuse de V0. Se retiró el Docker aislado y se conservaron los recursos principales. [Informe de cierre](RESULTADOS_REGRESION.md) · [Comparación](evidencias/f12/diferencial.json) · [Docker](evidencias/f12/docker-cierre.json)

## Ejecución MDD-13-01

29 de noviembre de 2026, Ciudad de México. El agente principal verificó Git, cotejó V2 y añadió dos jobs a `Application checks`. Probó el gate en un worktree desechable con `npm ci`, renovó la auditoría de los once grafos de producción y conservó el seguimiento de desarrollo. Se documentaron fallos iniciales y reconfirmación del reproductor, la lógica de estados simulados y los resultados por revisión. Docker se inspeccionó en lectura. El alcance de F12 se reutilizó con sus oráculos y limitaciones. El acta emite RECHAZADO por el contrato de campañas y registra la aprobación humana pendiente. [Ejecuciones](evidencias/f13/README.md) · [Acta](ACTA_CONTROL_CALIDAD.md).

## Ejecución MDD-13B-01

29 de noviembre de 2026, Ciudad de México. Se reprodujo el oráculo original con el lockfile de CRM antes y después de exigir la clave explícita. Las nuevas suites fallaron con los blobs anteriores y aprobaron en `ffd2687`. PostgreSQL aislado verificó autorización, cero transacciones rechazadas, una campaña y un único outbox sin despacho. Se reconfirmó la secuencia MDD en el entorno de su job tras apartar los directorios ignorados de CRM en la copia temporal. QG-CR-01 aprobado, dictamen consolidado bloqueado por evidencia pendiente y aprobación humana pendiente. [Comandos y resultados](evidencias/f13/cierre-13b/README.md) · [Acta](ACTA_CONTROL_CALIDAD.md#reevaluación-f13-b).

## Ejecución MDD-14-01

**Fecha** 29 de noviembre de 2026, Ciudad de México. **Ejecutor** agente principal Codex, sin subagentes. **Encargo** [P-MDD-14](PROMPTS.md#p-mdd-14--documentación-académica-final). Se encontró el repositorio Git en la carpeta de la aplicación dentro del espacio de trabajo. Se creó `feature/mdd-fase-14-documentacion` desde `0fc406b` con el árbol inicial limpio.

- Se cotejaron `git status`, `git log`, `git rev-parse`, `git ls-tree`, `git diff` y los expedientes de F00–F13-B. La validación abarcó 70 archivos Markdown, 2.357 enlaces relativos, 509 fragmentos y 108 referencias a SVG/PNG, sin destinos o fragmentos inválidos en ese alcance. El archivo Git del árbol preparado permitió verificar comandos y rutas de instalación, 30 apartados del informe, artefactos y resultados de los reportes JSON. Se cotejaron diez pares commit/árbol y la identidad de 845 rutas fuera de la documentación.
- Se consolidaron 30 apartados académicos, el recorrido de demostración de 18 minutos, la evidencia por revisión y la entrada F15. Se inspeccionaron visualmente tres capturas F10 sin generar archivos de imagen.
- La revisión de publicación recorrió blobs de Git accesibles, inventarió archivos sensibles y grandes y verificó metadatos del Word. Los hallazgos de rutas locales y autoría histórica quedan como asuntos de preparación de publicación. [Revisión](REVISION_PUBLICACION.md)
- Se preservaron resultados históricos y alcance dirigido de F13-B. Se realizó validación documental ligera, sin campañas de aplicación ni compilaciones. F15 queda pendiente de autorización.

[Informe](INFORME_FINAL.md) · [Demostración](GUIA_DEMOSTRACION.md) · [Índice](INDICE_EVIDENCIAS.md) · [Entrada F15](ENTRADA_AUDITORIA_F15.md)

## Ejecución MDD-15-01

30 de noviembre de 2026, Ciudad de México. El principal creó la rama local `feature/mdd-fase-15-auditoria-final` desde el checkout limpio de F14, verificó Git, leyó las fuentes iniciales, ejecutó los dos archivos de regresión CRM/BFF (6+8), ensayó el agregador con 17 entradas, inspeccionó historial y privacidad, y contrastó los 36 destinos de la guía desde un archivo Git limpio en memoria. Dos revisores reales trabajaron en UML/pilotos y pruebas/regresión. Confirmaron 7 salidas canónicas, 91/91 MDD, 233 valores y 5/10 PNG idénticos en el contraste histórico. El cotejo del registro local de F09 confirmó el metadato de sesión del tester. Se redactó y verificó el cierre local. El escaneo de enlaces corrigió un falso positivo en directorios implícitos del árbol antes de archivar el resultado. Ninguna campaña Docker, modificación funcional o publicación. [Comandos y resultados](AUDITORIA_FINAL.md#5-verificaciones-realmente-ejecutadas) · [Verificador](evidencias/f15/verificar.py)

## Cierre documental de certificación remota F15

30 de noviembre de 2026, Ciudad de México. Encargo de incorporar el run `46386192113`, actualizar los dictámenes, preservar el expediente original y publicar únicamente el cierre documental saneado en `entrega/mdd-f15-publica`. Se verificaron por `gh api` la ejecución, los jobs y el artefacto, por `gh run download` los reportes y por SHA-256 el ZIP descargado por ID. Se contrastaron los logs de la ejecución ya completada y se recalcularon las métricas del reporte. La revisión de campos, cadenas y huellas sustentó la publicación de las copias sanitizadas. Cierre F15-01/02 sobre `652828a58ecb65ae5a972205dad1b18832dbe939`. Aprobación humana pendiente. [Ejecución](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113) · [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md) · [Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15)
