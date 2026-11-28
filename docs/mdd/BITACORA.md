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
