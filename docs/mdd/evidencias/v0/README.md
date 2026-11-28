# Línea base V0 · Fase 01

**Commit** `fc297e3c514cd2f0134bfc637f2a018aa6565f75`  
**Árbol Git** `abf1f8b5b6d6940bf5f6999b59a99a5a15783437`  
**Fecha de ejecución** 27 de noviembre de 2026, Ciudad de México. El registro de comandos conserva horas UTC.

[Procedimiento](PROCEDIMIENTO.md) · [Comandos, códigos de salida y huellas](ejecuciones.json) · [Bitácora](../../BITACORA.md#ejecución-mdd-01-01)

## Verificación local actual

Se ejecutó desde un archivo Git del SHA, con dependencias instaladas mediante los once lockfiles. Entorno macOS 26.7.1 x86_64, Git 2.51.1, Node 22.21.0, npm 11.6.2, Next.js 16.3.8 y Playwright 1.58.2. Chromium 145.0.7632.6 inició y cargó un documento de prueba.

| Paquete | Pruebas aprobadas/ejecutadas | Archivos Vitest | Lint | Tipos | Compilación |
| --- | ---: | ---: | --- | --- | --- |
| Web | 144/144 (135 Vitest + 9 node:test) | 32 | Aprobado | Aprobado | Aprobada, Turbopack |
| Auth | 36/36 | 6 | Aprobado | Aprobado | Aprobada |
| Catalog | 30/30 | 7 | Aprobado | Aprobado | Aprobada |
| Inventory | 13/13 | 3 | Aprobado | Aprobado | Aprobada |
| Pricing | 24/24 | 6 | Aprobado | Aprobado | Aprobada |
| Orders | 23/23 | 6 | Aprobado | Aprobado | Aprobada |
| Realtime | 16/16 | 4 | Aprobado | Aprobado | Aprobada |
| Analytics | 17/17 | 5 | Aprobado | Aprobado | Aprobada |
| Logistics | 18/18 | 5 | Aprobado | Aprobado | Aprobada |
| CRM | 19/19 | 5 | Aprobado | Aprobado | Aprobada |
| Notification | 24/24 | 5 | Aprobado | Aprobado | Aprobada |
| **Total** | **364/364** | **84** | **11/11** | **11/11** | **11/11** |

Todas las comprobaciones de esta tabla devolvieron código 0. Realtime aprobó el caso con un servidor HTTP efímero en loopback en el primer intento. El [build web](logs/web-build.log) completó Turbopack y la generación de 49 páginas estáticas en el primer intento. El build alternativo con Webpack quedó sin ejecutar porque el comando estándar aprobó.

El [informe histórico](../../../../AUDITORIA_TECNICA.md#11-resultados-de-verificaciones-ejecutadas) registró también 364 casos. Las cifras de esta tabla proceden de esta ejecución. El gate de GitHub registrado para el mismo árbol es evidencia histórica separada.

## Docker Compose

El daemon Docker Desktop 29.7.2 respondió en el contexto `desktop-linux` con Compose 5.5.1. Las seis validaciones `config --quiet` devolvieron 0 con credenciales sintéticas. Perfiles validados: base, universitario, integración, release base, release fases 4–6, y universitario más release fases 7–9. El [preflight de integración](logs/compose-preflight.txt) confirmó puertos de loopback libres, volúmenes propios y SMTP de captura antes de arrancar.

Se construyeron las 12 imágenes de aplicación con sus Dockerfiles de V0, incluido el build web con Turbopack. El [primer arranque](logs/docker-up.log) devolvió 1 con RabbitMQ sin salud. El [diagnóstico](logs/rabbitmq-initial-diagnostic.log) registró `eacces` al leer su cookie Erlang y recuperación por el reinicio automático. [El reintento](logs/docker-up-retry.log), con la misma configuración, devolvió 0. El [inventario en ejecución](logs/compose-runtime.txt) registra los 24 contenedores e IDs de imagen, tras verificar que los montajes, redes y puertos pertenecían al proyecto aislado. Gateway, web y Mailpit respondieron HTTP 200.

**Estados empleados.** Aprobado implica salida 0 y se limita al alcance descrito. Fallido implica error observado al ejecutar. Bloqueado identifica un prerrequisito incumplido. No ejecutado indica ausencia de una corrida del caso.

## Certificación de integración

`GITHUB_SHA=fc297e3c514cd2f0134bfc637f2a018aa6565f75 npm run certify:release` devolvió **0**. Aprobaron **14/14 pasos** del gate original, con estabilidad incluida. El [log de certificación](logs/certify.log) conserva los resultados de las comprobaciones y [el registro de procesos](logs/gate-children.tsv) sus comandos y códigos de salida. En el [registro JSON](ejecuciones.json) se identifican solo los reportes generados o reescritos durante esta ejecución.

La estabilidad duró **30 minutos**, con 180 rondas, **1,080 solicitudes**, 0 errores y p95 de 29 ms en este entorno. [Serie de mediciones](estabilidad-serie.csv). En el escenario de navegador de Realtime, las 12 ventas tuvieron p95 de 1,040 ms frente a un objetivo de 3,000 ms, y se recuperó el snapshot al reconectar. Son observaciones locales sobre datos sintéticos.

| Suite Playwright incluida en el gate | Aprobados | Fallidos | Omitidos | Salida |
| --- | ---: | ---: | ---: | ---: |
| `accounts` | 5 | 0 | 0 | 0 |
| `phases-four-six` | 4 | 0 | 0 | 0 |
| `phases-seven` | 6 | 0 | 0 | 0 |

## Suite Playwright `principal`

Se ejecutó la configuración original de V0 contra `mdd-v0-principal`, un segundo stack de 24 contenedores. El preparador adaptado y los tres HTTP de disponibilidad devolvieron 0 en ambas corridas. La primera creación de redes falló por agotamiento del pool de Docker. El arranque aprobó después de retirar las redes y los volúmenes del stack de certificación. Se verificó que los 26 valores privados de ambos proyectos eran distintos. [Procedimiento y adaptación](PROCEDIMIENTO.md).

| Corrida con fixture nuevo | Aprobados | Fallidos | No ejecutados por serie | Salida |
| --- | ---: | ---: | ---: | ---: |
| [Inicial](logs/playwright-principal-attempt1.log) | 3 | 1 | 3 | 1 |
| [Repetición](logs/playwright-principal.log) | 3 | 1 | 3 | 1 |

En ambas corridas, Playwright observó HTTP **409** al iniciar el empaque en Pick & Pack, donde el [caso original](../../../../e2e/principal/flows.spec.ts#L30) esperaba **200**. Aprobaron alta con Mailpit, compra/cancelación online y venta física. La ejecución serial omitió el caso de reparto y teselas en vivo, el de confirmación de entrega en cliente y el de campaña/cupón. Se conservaron ambos intentos como referencia de regresión.

## Cierre del entorno

Se retiraron los contenedores, volúmenes y redes de las dos instancias sintéticas. El [cotejo de Docker](logs/docker-final-isolation.log) confirmó los mismos IDs y estados de contenedor del principal. Las etiquetas de imagen V0 quedan disponibles localmente. El [cotejo de la copia](logs/source-integrity-final.log) limitó las diferencias a archivos de documentación escritos por los runners.

## Capturas de referencia

Tres capturas de Playwright con fixtures sintéticos para la comparación visual de escritorio en regresión. Los importes, SKU, pedidos y horas corresponden a esta corrida y pueden variar al regenerar fixtures. [Huellas SHA-256](capturas/SHA256SUMS).

| Piloto | Vista capturada | Suite |
| --- | --- | --- |
| M-01 | [Pick & Pack con detalle e historial operativo](capturas/m-01-pick-pack.png) | `phases-four-six` |
| M-03 | [Reabastecimiento y umbral inclusivo](capturas/m-03-reabastecimiento.png) | `phases-seven` |
| M-05 | [Dashboard con inventario agotado tras actualización](capturas/m-05-agotado-realtime.png) | `phases-seven` |
