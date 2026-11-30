# Evidencias de Fase 13

29 de noviembre de 2026, Ciudad de México. Agente principal Codex con responsabilidad sobre la implementación, comprobación y dictamen técnico. La actividad se realizó sin delegación. El [encargo literal](prompt-recibido.md) se recuperó del mensaje de esta tarea. El [acta](../../ACTA_CONTROL_CALIDAD.md) registra el dictamen de producto, la conclusión de la fase y la aprobación humana pendiente.

## Revisiones y aplicabilidad

| Revisión | SHA completo | Árbol Git |
| --- | --- | --- |
| V2 funcional | `8495031c2620f4800839f443d1347218b335cce1` | `6d4c2eae538c98ee1b4f11719f6ba322d2621b71` |
| Cierre F12 | `de7165d60f95f60bf72e4636994faa8faf8f8c61` | `ac91e7ba0f24feb8aa478b00e3a9fa1bb797b79d` |
| Configuración F13 evaluada | `ee851df7133d7c717ac5b74aa93757553e9f910c` | `6fc58e31adfd311cff1384549c1b6476169c1fad` |

El cambio respecto a V2 fuera de `docs/mdd` comprende `.github/workflows/ci.yml` y `scripts/check-mdd-quality.mjs`. Se compararon los blobs de los once lockfiles y sus SHA-256 con el inventario F12. Coincidieron el código, modelos, artefactos, configuración Compose, reglas de checkout, comandos de certificación, pruebas y el documento que actúa como oráculo MDD. Se confirmó el SHA-256 de los 20 PNG V1/V2 citados por el reporte visual. El cierre F13 agrega la documentación y evidencias de la revisión de los controles. [Revisiones, inventario y blobs](revisiones.json) · [Estado y referencias históricas](../../ESTADO_PROYECTO.md).

| Evidencia histórica | Alcance aplicable en F13 |
| --- | --- |
| [481/481 y verificaciones por paquete](../f12/suites.json) | Pruebas, lint, tipos y builds de V2. Incluye reconfirmación del build web con instalación física. |
| [Certificación V2](../f12/v2/gate.json) | 13/13 con el script, configuración y fuentes conservados. `stabilityIncluded: false`. Aplica al protocolo F12 de integración local. |
| [Diferencial](../f12/MATRIZ_DIFERENCIAL.md) y [consumidores](../f12/identidad-consumidores.json) | Seis recorridos por revisión, 233 valores V1/V2, integración de M-01, M-03 y M-05, diferencias de mantenimiento y límites. Conserva el intento inicial y el reintento de USR-01. |
| [Comparación visual](../f12/visual.json) y [medición de latencia](../f12/v2/verification-inventory-browser-latency.json) | Los mismos PNG y series se revisaron para RNF-09 y RNF-10. El acta conserva la caracterización dirigida de las cinco diferencias V1/V2. |
| [Diagnóstico CRM](../f12/v2/crm-f09-diagnostic.log) y [Pick & Pack](../f05/DIAGNOSTICO_HTTP_409.md) | Se conservan los oráculos y los defectos abiertos. F13 revisó el contrato, las fronteras y el riesgo residual. |
| [Auditoría histórica de V1](../v1/cierre-08b/seguridad.md) y [estabilidad de V0](../v0/README.md#certificación-de-integración) | Referencias por fecha y entorno. Para seguridad se consultó de nuevo el registro en F13. La estabilidad de V0 no acredita V2. |

## Ejecuciones locales nuevas

| Comando o comprobación | Salida | Evidencia u observación |
| --- | ---: | --- |
| `git status --short --branch`, `git rev-parse HEAD 'HEAD^{tree}'`, `git cat-file -t` y `git worktree list` | 0 desde la raíz Git `web` | El primer sondeo falló desde el directorio padre del repositorio. Desde `web`, F12 estaba limpio y las referencias declaradas existían. |
| `git diff --exit-code 8495031 HEAD -- <insumos de revisiones.json>` | 0 | Identidad de entradas funcionales, configuración relevante y oráculos. El diff de nombres fuera de `docs/mdd` reporta solo los dos archivos de CI. |
| `git worktree add --detach <temporal> ee851df7133d7c717ac5b74aa93757553e9f910c` y `npm ci --offline --no-audit --no-fund` | 0 | Instalar desde lockfile raíz en una copia física. Windows, Node 25.0.0, npm 9.7.1, 443 paquetes instalados. La auditoría se ejecutó en su propio paso. |
| `node --check scripts/check-mdd-quality.mjs` y `npm run lint -- scripts/check-mdd-quality.mjs` | 0 | Sintaxis y lint dirigido con el lockfile. |
| `actionlint -no-color .github/workflows/ci.yml` | 0 | Versión 1.7.12, binario temporal descargado de su publicación y cotejado con el SHA-256 de la versión. El primer flag `-color=` era inválido y devolvió 2 antes de validar YAML. [Publicación](https://github.com/rhysd/actionlint/releases/tag/v1.7.12) |
| `node docs/mdd/evidencias/f13/reproducir.cjs <temporal> <bash>` | 0 en reconfirmación | Cinco escenarios completos, cuatro negativos. La comprobación de Bash probó éxito, fallo, omisión, cancelación y estado ausente. El reproductor verifica que los jobs originales, triggers, concurrencia y permisos coincidan con F12. [Resultados](gate-local.json) |
| `npm run mdd:check` | 0 | Siete huellas canónicas tras los fixtures con el lockfile en el worktree. También se cotejó la copia principal con salida 0. [Huellas](gate-local.json) |
| `node scripts/audit-release-dependencies.mjs` | 0 | Once grafos desde copias de manifiestos y lockfiles. Cero hallazgos de producción. [Conteos](seguridad.json) |
| `npm audit --include=dev --json` | 1 | Raíz web con desarrollo incluido. Nueve moderados y uno alto. Los advisories directos y los conteos se registran aparte de producción. [Conteos](seguridad.json) |
| `git worktree remove <temporal>` | 0 | Copia limpia tras restaurar los fixtures. Se retiraron también las carpetas y archivos temporales propios de la auditoría y del linter. [Entorno](entorno.json) |

El primer uso del reproductor aprobó el caso canónico y alcanzó dos negativos antes de detenerse por preparar el fixture semántico con la etiqueta equivocada (`lte` frente a `le`). El segundo alcanzó los escenarios y se detuvo al retirar el directorio temporal vacío del resumen en Windows. Después de corregir la limpieza, un intento canónico registró 90 pruebas aprobadas y un timeout de 5 s en la prueba existente de propagación del CLI. El gate devolvió 1. Se repitió el mismo comando con los mismos límites y el caso canónico aprobó 91/91. El [reporte estructurado](gate-local.json) es la reconfirmación completa y conserva los estados de salida comprobados. El timeout queda como limitación de la ejecución local.

## Reproducción

Desde la raíz Git, reservar una carpeta nueva dentro del directorio temporal, con nombre `mdd-f13-quality-<identificador>`. Crear un worktree separado por SHA. En el worktree, ejecutar `npm ci --offline --no-audit --no-fund` con caché suficiente. Con acceso al registro se puede usar `npm ci`. Conservar esa copia limpia. Ejecutar el guion desde la raíz Git principal con Node, apuntando al worktree e indicando el ejecutable de Bash si se usa Windows. El guion modifica únicamente una entrada por caso dentro del worktree autorizado, coteja bytes y restaura cada fixture antes de pasar al siguiente. Retirar ese worktree con `git worktree remove <temporal>` tras verificar su estado.

```sh
git worktree add --detach <temporal> ee851df7133d7c717ac5b74aa93757553e9f910c
npm --prefix <temporal> ci --offline --no-audit --no-fund
node docs/mdd/evidencias/f13/reproducir.cjs <temporal> <bash>
git -C <temporal> status --porcelain
git worktree remove <temporal>
```

Para repetir la auditoría de seguridad, exportar o copiar los once pares `package.json`/`package-lock.json` del mismo SHA a un directorio temporal con las mismas rutas, junto con `scripts/audit-release-dependencies.mjs`. Crear allí `docs/` y ejecutar ambos comandos de auditoría desde esa raíz con acceso al registro. Conservar conteos, códigos y referencias públicas de advisories. El resultado se fecha por consulta. En F13 el workflow se configuró y se comprobó localmente. **GitHub Actions remoto: no ejecutado.** [Workflow](../../../../.github/workflows/ci.yml) · [Procedimiento](../../QUALITY_GATE.md).

## Protección y limitaciones

El expediente guarda resultados estructurados y referencias a evidencia previa, sin volcar variables de entorno, contenido de sesiones, datos de clientes ni trazas de navegador. Se revisó el contenido nuevo y se buscaron patrones de credenciales, claves privadas, JWT, cabeceras de autenticación y direcciones de correo. Las pruebas utilizaron datos de fixture y estados simulados, y los reportes de auditoría se redujeron a metadatos.

Se inspeccionaron Docker 29.9.3 y Compose 5.7.1. Los 24 contenedores y 11 volúmenes principales coincidieron por identidad antes y después. El proyecto de certificación permaneció vacío. El espacio libre de C: se midió antes, durante y tras retirar las copias temporales. F13 no necesitó construir imágenes, iniciar stacks ni repetir la certificación de V2. [Mediciones](entorno.json).

Los pendientes de retención, recuperación coordinada, estabilidad V2, cobertura visual y aprobación de metas siguen en el [acta](../../ACTA_CONTROL_CALIDAD.md). El [registro de defectos](../../pruebas/REGISTRO_DEFECTOS.md#seguimiento-de-fase-13) y la [matriz](../../MATRIZ_CONTROL_CALIDAD.md) conservan el criterio de CRM fallido, la ventana de Pick & Pack y las decisiones pendientes de la autoridad.
