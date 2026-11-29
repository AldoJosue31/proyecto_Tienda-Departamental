# Validación integral V1 · Fase 08

Las secciones 1–19 conservan el informe emitido en Fase 08. El [cierre de 08-B](#20-cierre-dirigido--fase-08-b) registra su revisión de mantenimiento. La [reanudación de 08-C](#22-reanudación-y-cierre-de-fase-08-c) registra la corrección y su dictamen.

## 1. Resumen ejecutivo

**V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.** Se corrigió una regresión del build Docker web causada por el contexto de construcción. Sobre la candidata corregida aprobaron el gate oficial **14/14**, sus **15/15** casos Playwright y la estabilidad de **1.080/1.080** solicitudes. En las suites locales aprobaron **472/472** casos, incluidos los 91 de MDD. Los tres pilotos participaron en el stack integrado y los oráculos dirigidos de M-01 y M-03 igualaron sus referencias.

El pipeline completo de CI sigue bloqueado por la auditoría de dependencias, que obtuvo el mismo resultado en V0 y V1. La serie adicional `principal` conserva un fallo reproducible en ambas revisiones. La entrega se confirma y queda persistida, pero el mensaje desaparece al actualizar la lista. Los dos casos que la serie omitió aprobaron por separado en ambas versiones. [Dictamen](#18-dictamen-técnico).

## 2. Identificación de V0 y V1

| Revisión | Commit base | Árbol Git | Evidencia asociada |
| --- | --- | --- | --- |
| V0 | `fc297e3c514cd2f0134bfc637f2a018aa6565f75` | `abf1f8b5b6d6940bf5f6999b59a99a5a15783437` | Referencia de F00, ejecución F01 y repetición complementaria en copia aislada. |
| Candidata inicial | `5c65a41f3ac7e6525b5f5a77033e2007c44a9d28` | `3a2de582e9b75ec855f4427e72d8bf1128b9bc04` | Revisión F07 fijada antes de las suites locales y el primer build de Compose. |
| Candidata corregida | `5c65a41f3ac7e6525b5f5a77033e2007c44a9d28` | `f2c576d69df7752fe175dbeb5cd6c1995d6563fe` | Revisión de empaquetado, construida y ejercitada en Docker. |

La rama local `feature/mdd-fase-08-validacion-v1` se creó desde la candidata inicial con el árbol limpio. Se identificó la candidata corregida con un índice temporal de Git. El único cambio de F08 en los insumos ejecutables es el [parche de contexto de construcción](evidencias/v1/reproduccion/candidate-r2.diff). El runner serializa `GITHUB_SHA`. En F08 se pasó allí el **árbol corregido**, y el [registro de ejecución](evidencias/v1/ejecuciones.json) conserva el commit base por separado.

## 3. Alcance

Se ejecutaron los tres pilotos y las suites existentes de web, microservicios, infraestructura, integración y navegador. La comparación toma la ejecución de F01 como referencia y añade comprobaciones pertinentes sobre V0 aislada. [Matriz comparativa](evidencias/v1/MATRIZ_V0_V1.md).

## 4. Entorno

Windows 11 Pro, build 26200, Intel Core i3-10100F con 4 núcleos y 8 hilos, y 15.87 GiB de RAM física. Docker Desktop usó el contexto Linux, Engine 29.9.3, Compose 5.7.1 y límites visibles de 8 CPU y 7.69 GiB en la VM. El host ejecutó Node 25.0.0 y npm 9.7.1. Las imágenes de aplicación se construyeron con Node 22 Alpine. Next.js 16.3.8, Vitest 4.1.11, TypeScript 5.9.3 y Playwright 1.58.2 con Chromium 145.0.7632.6. [Inventario inicial](evidencias/v1/before.json) · [Versiones](evidencias/v1/toolchain.json).

Los runners trabajaron con archivos Git exportados, lockfiles del proyecto, datos y credenciales sintéticos, correo capturado y puertos de loopback. El gate usa el nombre fijo `departamental-five-phases` y subredes propias en `10.242`. Los recorridos adicionales cambian a 3106, 28005 y 18026 porque 3005 y 18000 pertenecían al principal. [Configuración efectiva](evidencias/v1/preflight.json) · [Reproducción](evidencias/v1/README.md).

## 5. Verificación MDD

| Comando | Resultado |
| --- | --- |
| `npm run mdd:validate` | Salida 0. Tres PIM y tres PSM válidos. |
| `npm run mdd:transform` | Salida 0 en las dos regeneraciones de los tres PSM. |
| `npm run mdd:generate` | Salida 0 en las dos generaciones de los cuatro módulos TypeScript. |
| `npm run mdd:check` | Salida 0. También aprobó sobre el árbol corregido. [Cotejo](evidencias/v1/logs/mdd-check-r2.log). |
| `npm run mdd:test` | 91/91 y contratos TypeScript aprobados en la repetición. La primera corrida excedió el timeout del caso CLI. |

Las huellas de las diez entradas y salidas coincidieron antes y después de regenerar dos veces. La suite verifica deriva de contenido e inventario, referencias, identificadores, trazabilidad y tipos. Los tres PSM y cuatro módulos coinciden byte a byte con los blobs canónicos. En la exportación inicial Git convirtió a CRLF los finales de los tres PIM. El cotejo en memoria mostró identidad con sus blobs al normalizar el salto de línea, y `git -c core.autocrlf=false archive` conservó los diez archivos byte a byte. [Huellas](evidencias/v1/artifacts-before.sha256) · [Identidad F05–F07](evidencias/v1/identidad-artefactos.json) · [Ejecuciones](evidencias/v1/ejecuciones.json).

## 6. Resultados de la aplicación web

Aprobaron **235/235** casos en el comando oficial, 226 de Vitest y 9 de Node Test. Vitest incluye 91 casos exclusivos de MDD y los **9/9** contratos del grupo de F07, comprobados también por separado. El lint general y el lint de CI devolvieron 0. El typecheck devolvió 0 y `next build` con Turbopack generó 49/49 páginas. El build oficial de imagen aprobó tras corregir el contexto, con el chequeo de tipos de Next.js activo. [Web](evidencias/v1/logs/web-test-repeat.log) · [Contratos](evidencias/v1/logs/contracts-f07.log) · [Build host](evidencias/v1/logs/web-build.log) · [Build Docker](evidencias/v1/logs/docker-build-r2.log).

## 7. Resultados de los diez microservicios

| Paquete | Pruebas aprobadas | Lint | Typecheck | Build independiente |
| --- | ---: | --- | --- | --- |
| Auth | 36/36 | 0 | 0 | 0 |
| Catalog | 30/30 | 0 | 0 | 0 |
| Inventory | 13/13 | 0 | 0 | 0 |
| Pricing | 24/24 | 0 | 0 | 0 |
| Orders | 23/23 | 0 | 0 | 0 |
| Realtime | 16/16 | 0 | 0 | 0 |
| Analytics | 17/17 | 0 | 0 | 0 |
| Logistics | 35/35 | 0 | 0 | 0 |
| CRM | 19/19 | 0 | 0 | 0 |
| Notification | 24/24 | 0 | 0 | 0 |
| **Total** | **237/237** | **10/10** | **10/10** | **10/10** |

Cada paquete usó su lockfile y sus scripts. Logistics incluye 17 casos nuevos de caracterización. [Comandos y logs](evidencias/v1/ejecuciones.json).

## 8. Resultados de infraestructura

Compose aprobó los seis perfiles. El perfil aislado arrancó 24/24 contenedores sanos en su segunda invocación. Kong, web y Mailpit devolvieron HTTP 200. Se observaron PostgreSQL 16.16, Redis 7.4.12, RabbitMQ 4.4.1, Kong 3.9.3, Mailpit 1.27.10 y Node 22.23.5 en el contenedor web. Redis respondió al patrón de prueba con TTL activo y se verificaron los enlaces entre dominios. Dedicó 11 volúmenes y 32 redes al stack de certificación. Se cotejaron 26 variables privadas distintas en las cuatro corridas aisladas. [Arranque y healthchecks](evidencias/v1/runtime.json) · [HTTP](evidencias/v1/health.json) · [Versiones](evidencias/v1/logs/runtime-versions.log) · [Aislamiento de credenciales](evidencias/v1/credenciales-aisladas.json). La imagen de ejecución web conservó `.next/BUILD_ID` y el build no trasladó el árbol de servicios, tests ni el dotenv de integración al runtime. [Comprobación](evidencias/v1/logs/web-image-boundary.log).

Se retiraron contenedores, volúmenes, redes y 16 etiquetas de imagen de F08. El cotejo inicial y final conserva **24 contenedores, 11 volúmenes y 22 redes principales**, además de las tres redes integradas de Docker. Coincidieron los IDs, imágenes, estados, tiempos de arranque, reinicios y metadatos de volúmenes. [Cotejo final](evidencias/v1/docker-cotejo.json).

## 9. Resultados de integración

**El certificador oficial devolvió 0 y aprobó 14/14 pasos**, con tres suites de navegador y la ventana completa de estabilidad. Los runners oficiales ejercitaron catálogo y caché, registro y SMTP, autorización en Kong y BFF, carrito, compra, ventas, reservas, expedición, entrega, compensación y recuperación de dependencias. El gate comprobó stock y ventas concurrentes con PostgreSQL real, publicación tras caída del broker y reconexión de Realtime. La auditoría aislada de requisitos pasó 24/24. El gate de dependencias de CI se ejecutó aparte y quedó fallido con resultados idénticos en V0 y V1. [Registro de integración](evidencias/v1/logs/certify.log) · [Auditoría HTTP](evidencias/v1/reportes/audit-runtime-integration-2026-11-28.json). [Informe de certificación](evidencias/v1/reportes/verification-ci-gate.json).

## 10. Resultados Playwright e interfaz

| Suite V1 | Aprobadas | Fallidas | Omitidas | Evidencia |
| --- | ---: | ---: | ---: | --- |
| `accounts` | 5 | 0 | 0 | [Reporte](evidencias/v1/reportes/verification-accounts-browser.json) |
| `phases-four-six` | 4 | 0 | 0 | [Reporte](evidencias/v1/reportes/verification-phases-four-six-browser.json) |
| `phases-seven` | 6 | 0 | 0 | [Reporte](evidencias/v1/reportes/verification-phases-seven-browser.json) |
| `principal`, primera serie | 4 | 1 | 2 | [Reporte](evidencias/v1/reportes/v1-principal-browser.json) |
| `principal`, seguimiento de pedido y CRM omitidos en la serie | 2 | 0 | 0 | [Repetición dirigida](evidencias/v1/reportes/v1-repeat-principal-resume-browser.json) |
| M-01 dirigido | 2 | 0 | 0 | [Reporte](evidencias/v1/reportes/m01-browser.json) |

Las pruebas con Chromium ejercitaron navegación, formularios, catálogo, caja, administración, inventario, Pick & Pack, despacho, GPS emulado y actualizaciones Realtime. Se cotejaron tres escenas de referencia con sus capturas V0. La comparación estática confirmó identidad de frontend, activos y migraciones. Los datos de prueba, el desplazamiento de Windows y el instante de render explican diferencias observadas en las capturas. La comparación visual completa permanece en F12. [Capturas y observaciones](evidencias/v1/capturas/README.md) · [Cotejo de archivos](evidencias/v1/comparacion-estatica.txt). Una toma inmediata de M-05 coincidió con el redibujado de gráficas y la toma posterior verificó el render estable con el mismo SKU agotado. El mapa adicional cargó teselas reales en V0 y V1. [Capturas de M-05 y reparto](evidencias/v1/capturas/README.md).

## 11. Comparación con V0

F01 registró 364/364 casos locales, 14/14 pasos de certificación y 15/15 casos de navegador incluidos en el gate. V1 pasó 472/472 pruebas locales tras la repetición. El delta consta de 91 casos MDD y 17 de caracterización de Logistics. El diff conserva los casos originales. Dos contratos cotejan sus valores públicos con las definiciones generadas y su consumo. El fixture de `principal` espera confirmación y versión vigente tras asignar al repartidor, y conserva la expectativa HTTP original. [Ejecución F01](evidencias/v0/README.md) · [Matriz](evidencias/v1/MATRIZ_V0_V1.md).

F01 detuvo `principal` con el 409 anterior y omitió tres casos. F05 aprobó los primeros cuatro de V0 con el fixture sincronizado. F08 repitió la suite de siete casos con ese fixture en una copia de V0 y en V1. Ambas aprobaron los primeros cuatro, cargaron teselas reales y guardaron `DELIVERED` versión 5, con fecha de entrega. En ambas falló la aserción del mensaje de confirmación y la serie omitió los dos casos restantes. El componente de reparto tiene el mismo blob en V0 y V1. Al refrescar la lista, el estado vacío reemplaza la vista donde vive el mensaje. Los dos casos omitidos se ejecutaron con selección de casos existentes tras reconstruir su estado y esperar la cuota. Aprobaron en V0 y V1, incluidos el seguimiento de cliente y el cupón de CRM por Mailpit. El caso de confirmación de entrega conserva su fallo, incluso en la repetición dirigida de V1. [Comparación de entrega](evidencias/v1/principal-entrega-comparacion.json) · [V0 complementaria](evidencias/v1/reportes/v0-principal-resume-browser.json) · [V1 complementaria](evidencias/v1/reportes/v1-repeat-principal-resume-browser.json).

En la recuperación ordinaria de F07, la línea base confirmó en el tercer intento y el candidato en el segundo. Con el mismo intervalo de 15 s ambos confirmaron al segundo intento y el diferencial normalizado quedó vacío. Se conservaron los dos resultados. El código de reclamación, reprogramación y confirmación y los intervalos canónicos de Inventory y Logistics se mantuvieron en F08. [Resultados ordinario y controlado](evidencias/f07/comparacion.json).

## 12. Verificación de los tres pilotos

| Piloto | Consumo y controles inspeccionados | Evidencia previa reutilizada |
| --- | --- | --- |
| M-01 · RF-14 | `changeStatus` llama a `evaluateChangeStatus` sobre la fila bloqueada. El adaptador aplica la decisión y conserva actor, versión, UPDATE condicional, historial y evento en una transacción. | [F05](PILOTO_M01_PICK_PACK.md) cambió el origen de PP-T02 y observó 200/SHIPPED con política canónica y 409/PACKING con la mutada. |
| M-03 · RF-10 | Inventory usa `availableStock` al mapear la fila, `isLowStock` al publicar y los límites generados en DTO. El filtro SQL de lectura, sus restricciones, transacciones y bloqueos conservan sus funciones. | [F06](PILOTO_M03_INVENTORY.md) observó la equivalencia TypeScript–PostgreSQL y el efecto de sustituir `le` por `lt`. F07 añadió en ese archivo el contrato de M-05. Cálculo, predicado y ruta de bajo stock coinciden. |
| M-05 · RF-13 | El outbox y su productor usan el contrato generado. Realtime declara y consume el binding generado, con ACK/NACK, DLQ, reconexión, deduplicación y revisión. El gateway emite el nombre generado para la audiencia autorizada. | [F07](PILOTO_M05_RABBITMQ_REALTIME.md) conserva los dos órdenes de despliegue y la mutación que derivó una cola y DLQ reales nuevas. |

La revisión dirigida comprobó el uso de los módulos en sus consumidores. Los contrastes canónicos, rechazados y mutados se cotejaron con 16 huellas previas. M-01 aprobó **2/2** por navegador con los guardias y efectos persistidos idénticos a F05. Su oráculo conservó el rechazo 409 por versión obsoleta. M-03 aprobó **7/7** sobre la misma imagen dentro del stack integral y su matriz SQL, HTTP y TypeScript coincidió con F06. Se repuso el barrido de reservas de 300 s de F06 únicamente tras la certificación para observar la expiración en el commit. M-05 conservó las dos colas durables y el binding con un consumidor activo. El navegador recibió 12 actualizaciones por ventas reales de prueba y se resincronizó tras la desconexión. [Paridad dirigida](evidencias/v1/paridad-pilotos.json) · [Topología](evidencias/v1/logs/rabbit-bindings.log) · [Conexión y latencia](evidencias/v1/reportes/verification-inventory-browser-latency.json).

## 13. Evaluación de RNF-09

Las metas de [F03](ARQUITECTURA_MDD.md#rnf-09--objetivos-propuestos-sujetos-a-aprobación) siguen sujetas a aprobación. Las mediciones cargan datos sintéticos en un entorno aislado y su configuración se indica en la sección 4. V0 y V1 se ejecutaron sobre hardware y sistemas operativos diferentes.

En una corrida con un Chromium local se midieron 12 ventas físicas consecutivas, desde el inicio de la solicitud HTTP de venta hasta el cambio de la celda de disponible. El p95 observado fue **1.057 ms** (rango 548–1.057 ms), dentro de la meta propuesta de 3.000 ms. El caso confirmó la resincronización del snapshot después de vender durante la desconexión. F01 registró 1.040 ms en su ejecución. [Serie y condiciones](evidencias/v1/reportes/verification-inventory-browser-latency.json).

La ejecución de estabilidad duró **1.800,016 s**. En 180 rondas separadas por 10 s, cada ronda hizo cinco lecturas de Gateway en paralelo y una lectura de web. Aprobó **1.080/1.080**, con cero errores y p95 de lectura **52 ms** frente a 29 ms de F01. Se tomaron 30 observaciones de salud. Esta fue una corrida en el hardware de la sección 4, con el proyecto principal activo y los demás stacks de F08 fuera de la ventana. [Serie, carga e imágenes](evidencias/v1/reportes/verification-stability.json).

PostgreSQL devolvió `PRIMARY KEY (id)` para `logistics_couriers`, donde se guarda la posición actual. Esto confirma un máximo de una fila de ubicación actual por repartidor. [Consulta](evidencias/v1/logs/logistics-location-pk.log).

La propuesta de 24 horas tras el cierre requiere un ensayo de retención con reloj controlado. RPO de cero operaciones confirmadas antes del corte y RTO hasta la mediana de tres restauraciones V0 requieren copia coordinada, corte y serie de restauraciones. Los ensayos de recuperación del broker comprueban el ciclo de mensajería bajo otro alcance. RNF-09 conserva sus pendientes.

## 14. Regresiones

La imagen web inicial falló por una regresión MDD de empaquetado. La exclusión `services` de `.dockerignore` dejó fuera los módulos y tipos que comprueban las suites MDD y de contrato durante el build. Next.js emitió `TS2307` y errores por directivas sin uso. Se añadieron nueve excepciones exactas para el grafo de tipos y sus cuatro módulos generados. El Dockerfile, el chequeo de Next.js, las expectativas y el código funcional de los servicios se conservaron. El build oficial aprobó sobre el árbol corregido, reutilizando las once imágenes de contextos idénticos. [Fallo](evidencias/v1/logs/docker-build.log) · [Corrección](evidencias/v1/reproduccion/candidate-r2.diff) · [Reejecución](evidencias/v1/logs/docker-build-r2.log).

La única regresión atribuida a MDD en el contraste fue el empaquetado inicial, corregido en esta fase. El fallo de confirmación de entrega se reprodujo en V0 con el mismo estado persistido, marcador de interfaz y blob del componente. [Comparación puntual](evidencias/v1/principal-entrega-comparacion.json).

## 15. Incidencias preexistentes

- F01 reprodujo el HTTP 409 con una versión obsoleta. F05 confirmó `SHIPMENT_VERSION_CONFLICT`, conservó el rastro original y obtuvo 4/4 con el fixture sincronizado en V0. La ventana de concurrencia del tablero queda pendiente. [Diagnóstico y trazas](evidencias/f05/DIAGNOSTICO_HTTP_409.md).
- La auditoría de dependencias de producción de CI devolvió 1 en V0 y V1. Coincidieron los once lockfiles y todos los conteos por severidad. La web tiene un aviso alto y uno crítico. Cada microservicio tiene tres avisos altos. El bloqueo de CI corresponde al grafo preexistente. [V0](evidencias/v1/reportes/v0-dependency-security.json) · [V1](evidencias/v1/reportes/v1-dependency-security.json).
- El lint general registró una advertencia de variable sin uso en el reproductor documental de F07. El lint de CI aprobó. [Lint general](evidencias/v1/logs/web-lint.log) · [Lint CI](evidencias/v1/logs/web-lint-ci.log).

## 16. Bloqueos

1. La auditoría obligatoria del workflow de integración exige cero avisos altos y críticos. Aprobó **0/11** paquetes tanto en V0 como en V1. Se ejecutó la certificación funcional por separado y conserva sus resultados. La actualización de dependencias preexistentes queda fuera de F08. [Auditorías comparables](evidencias/v1/MATRIZ_V0_V1.md).
2. La suite serial `principal` conserva una aserción fallida en la confirmación visual de entrega. V0 y V1 guardaron el mismo estado y los recorridos omitidos aprobaron por separado. La aserción original se mantuvo. [Evidencia de la incidencia](evidencias/v1/principal-entrega-comparacion.json).

## 17. Limitaciones

Los dos timeouts iniciales del caso CLI ocurrieron durante la construcción y las instalaciones. Las suites aprobaron al terminar esa carga, con el límite y las expectativas originales. Auth informó un fallo de migración transitorio y arrancó tras su reinicio automático. La segunda invocación del mismo Compose completó la salud de los 24 contenedores. [Ejecuciones iniciales y repetidas](evidencias/v1/ejecuciones.json) · [Arranque Auth](evidencias/v1/logs/auth-container-start.log).

La revisión automática bloqueó el borrado de la copia temporal del host y el intento específico de retirar sus dotenv sintéticos. El expediente publicado en el árbol local pasó la comprobación de archivos privados y valores de credenciales. El inventario Docker final se verificó por separado. [Verificación del expediente](evidencias/v1/verificacion-expediente.json) · [Cierre Docker](evidencias/v1/docker-cotejo.json).

Las mediciones de V0 y V1 se reportan por revisión y entorno. Los casos con GPS usan emulación o coordenadas de prueba. Las mutaciones de F05–F07 se reutilizaron como evidencia con hash. Los objetivos de retención y restauración coordinada quedaron sin ejecutar. La aprobación académica y la comparación con V2 tienen sus fases propias. La suite con el fixture histórico desincronizado queda como evidencia de F01/F05. En F08 se usó el fixture sincronizado. El código de ventana de concurrencia de Pick & Pack sigue pendiente de tratamiento.

## 18. Dictamen técnico

**V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.** La candidata `f2c576d69df7752fe175dbeb5cd6c1995d6563fe` queda identificada con evidencia reproducible. La regresión de empaquetado quedó corregida. La auditoría de CI y la suite serial completa mantienen abiertos los criterios de certificación integral y E2E. La rama conserva la corrección y el expediente como cambios locales sin commit. [Estado](ESTADO_PROYECTO.md) · [Aislamiento](evidencias/v1/docker-cotejo.json).

| Criterios de aceptación | Resultado comprobado |
| --- | --- |
| 1–3 · MDD, artefactos y consumidores | Cinco comandos aprobados, huellas iguales y tres pilotos ejercitados. |
| 4–6 · pruebas, lint, tipos y builds | Web y diez servicios aprobaron. El build Docker web aprobó en la revisión corregida. |
| 7 · integración | `certify:release` aprobó 14/14. Auditoría obligatoria del workflow fallida. |
| 8 · E2E | 23 de 24 casos V1 únicos aprobados entre las corridas iniciales y dirigidas. El caso restante reprodujo una incidencia de V0. |
| 9–11 · regresión, diferencias e interfaz | Regresión de empaquetado corregida. Se cotejaron contratos y escenas indicadas. Sigue pendiente el acuse visual de entrega. |
| 12 · entorno principal | Identidades y arranques cotejados. Recursos temporales retirados. |
| 13–14 · Git, evidencia y matrices | Commits base y árbol corregido identificados. Expediente y coordinación actualizados. |

## 19. Preparación para la fase 09

Quedan registrados PP-T01–06, INV-01–07 y EVT-P/B/C como insumos para el diseño de casos de F09, junto con los oráculos de F05–F08 y la matriz V0/V1. La validación técnica continúa condicionada por los bloqueos registrados. F09 conserva su autorización separada y RNF-10 requiere F11–F12. [Trazabilidad](MATRIZ_TRAZABILIDAD.md).

## 20. Cierre dirigido · Fase 08-B

**V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.** La auditoría obligatoria y la serie `principal` quedaron aprobadas en la revisión de mantenimiento. El gate completo sin estabilidad se detuvo dos veces en el paso 12 de 13 por una condición de carrera preexistente en la restitución de stock. El paso y su suite de navegador aprobaron por separado.

### Revisiones y clasificación

| Clase | Revisión y alcance |
| --- | --- |
| A · Integración MDD | El punto de control `92363556142b55f23d6c2f8afbfda8cc32b0ca8e` materializa el árbol `f2c576d69df7752fe175dbeb5cd6c1995d6563fe` que se evaluó en F08. El mantenimiento conserva los modelos, los cuatro módulos generados y sus consumidores M-01, M-03 y M-05. |
| B · Defecto preexistente | `6ce91ac0f0e8675650089b63d65a50b5ee9b6238` conserva el acuse de entrega al desaparecer la última entrega activa. Cambia el comportamiento observable en esa situación. |
| C · Infraestructura | `9236355` fija exclusivamente las excepciones de `.dockerignore` verificadas en F08. `3a84b99be8281b49911a5fbc47842ceb00521ddb` archiva por separado el informe y las evidencias originales de F08. |
| D · Seguridad | `33afcb6c275a9d9f88ca30ebbc2090575058d413` registra las actualizaciones compatibles de las dependencias auditadas. Web y los diez servicios conservan scripts y umbrales de auditoría. |
| E · Prueba | `a28c41575a90f914f7854c02ab278c432b1c23a7` añade al caso original la espera del HTTP 200 y de la lista vacía antes de comprobar el texto existente. La serie conserva sus siete casos y sus expectativas anteriores. |

Se ejecutó una exportación Git de la punta de `maintenance/mdd-fase-08b-cierre`, commit `33afcb6c275a9d9f88ca30ebbc2090575058d413`, árbol `9a954a634c5e92c7a3c478154c19a636d89379e0`. El punto de control y los expedientes quedaron en `feature/mdd-fase-08-validacion-v1`. V0 conserva el commit `fc297e3c514cd2f0134bfc637f2a018aa6565f75` y árbol `abf1f8b5b6d6940bf5f6999b59a99a5a15783437`. [Identidad, comandos y salidas](evidencias/v1/cierre-08b/ejecuciones.json).

### Diagnósticos y verificaciones locales

- **Auditoría de producción.** V0 y el punto de control MDD comparten los once lockfiles. V0 aislada volvió a obtener 0/11 con salida 1 y los mismos conteos de avisos. El registro npm respondió. El mantenimiento pasó 11/11 con salida 0 y cero hallazgos en producción. Una consulta adicional al grafo completo sigue encontrando avisos de herramientas de desarrollo. [Versiones, rutas, severidades y exposición](evidencias/v1/cierre-08b/seguridad.md).
- **Confirmación al repartidor.** La recarga quita la entrega completada de la lista de activas. Si era la última, la nueva rama de renderizado ocultaba el elemento que mostraba el mensaje, aunque el estado de React ya lo contenía. F08 acreditó `DELIVERED` con versión 5 en V0 y en el candidato. En F08-B, Chromium reprodujo el desmontaje con el componente exacto compartido por V0 y el punto de control. Con el componente reparado siguió visible el mismo mensaje tras el mismo HTTP 200 y la misma lista vacía. Esta reproducción usó respuestas simuladas y tiene su propio registro. [Datos previos de V0 y V1](evidencias/v1/principal-entrega-comparacion.json) · [Reproducción aislada](evidencias/v1/cierre-08b/reproduccion-antes.json).
- **Pruebas y compilación.** `npm ci`, lint, tipos y build aprobaron en 11/11 paquetes. Web aprobó 235/235 y los servicios 237/237. `mdd:check` y `mdd:test` aprobaron con 91/91, incluidas en el total local de 472/472. La primera corrida web agotó el límite del caso CLI concurrentemente con las compilaciones. El comando original aprobó después de finalizar esa carga. Los modelos, salidas generadas, consumidores y pruebas MDD de F08 mantienen las mismas huellas en ambas revisiones. [Comandos y salidas](evidencias/v1/cierre-08b/ejecuciones.json) · [Cotejo de archivos](evidencias/v1/cierre-08b/equivalencia.json).
- **Construcción y arranque.** Docker construyó 12/12 imágenes. Catalog informó un fallo de migración en el primer arranque. La misma configuración y las mismas imágenes arrancaron en el reintento y los 24 contenedores del stack de integración quedaron disponibles. [Registro de ejecución](evidencias/v1/cierre-08b/ejecuciones.json).
- **Playwright `principal`.** Los siete casos pasaron en una sola ejecución serial con Kong y la interfaz real. El caso de entrega comprobó el HTTP 200, la lista sin entregas activas y el acuse. PostgreSQL registró `DELIVERED`, versión 5 y fecha de entrega. Los dos casos antes omitidos aprobaron a continuación e incluyeron seguimiento, Dashboard, CRM y SMTP. Se mantuvieron los casos de asignación y Pick & Pack con el fixture sincronizado. La corrección solo mueve la presentación del mensaje al estado vacío cuando corresponde. [Reporte de Playwright](evidencias/v1/cierre-08b/reportes/principal.json) · [Confirmación PostgreSQL](evidencias/v1/cierre-08b/reportes/entrega-sql.json).

### Incidencia de integración y contraste

La primera corrida de `certify:release -- --skip-stability` aprobó los pasos 1–11. En el paso 12, la proyección tardía de Logistics quedó en `CANCELLED` y el intento de despacho obtuvo el HTTP 409 esperado. La prueba agotó 65 s esperando que Inventory volviera a 7 unidades tras reiniciar RabbitMQ. El gate se detuvo antes de ejecutar Playwright de fases 7. El mismo paso oficial pasó de nuevo, con los nueve controles y el límite original, sobre un stack nuevo de la misma revisión. Se conservaron las dos salidas. El episodio corresponde a la restitución de inventario al cancelar un pedido. Los resultados normalizados de los reintentos de M-05 en F07 siguen vinculados a su oráculo original. [Primer gate](evidencias/v1/cierre-08b/reportes/gate-primera-ejecucion.json) · [Primer paso API](evidencias/v1/cierre-08b/reportes/gate-fases-siete-primera.json) · [Repetición dirigida](evidencias/v1/cierre-08b/reportes/gate-fases-siete-dirigida.json).

Playwright de fases 7 aprobó 6/6 en la repetición dirigida. Una corrida de 12 ventas físicas sintéticas registró p95 de 1.101 ms desde la solicitud hasta el saldo visible en Dashboard y verificó la recuperación del snapshot tras reconectar. Usó un navegador y Docker local sano. El resultado observa la meta propuesta de 3.000 ms en esas condiciones. RNF-09 sigue pendiente de aprobación humana y de las mediciones de retención y recuperación coordinada. [Navegador](evidencias/v1/cierre-08b/reportes/gate-fases-siete-browser.json) · [Medición](evidencias/v1/cierre-08b/reportes/dirigida-latencia-inventario.json) · [Entorno](evidencias/v1/cierre-08b/entorno.json).

La reconfirmación completa volvió a aprobar los pasos 1–11 y a fallar en el paso 12. El registro dirigido muestra publicación confirmada de `order.cancelled.v1` al tercer intento, envío `CANCELLED`, saldo de 6 unidades, cero reservas y ausencia del evento exacto en la tabla de procesados de Inventory. RabbitMQ mostraba un consumidor y un mensaje entregado sin ACK en `inventory.order-cancelled.v1`. Las colas de reintento y DLQ estaban vacías. [Segundo gate](evidencias/v1/cierre-08b/reportes/gate-reconfirm.json) · [Consulta SQL](evidencias/v1/cierre-08b/reportes/cancelacion-sql.json) · [Colas y mensajes](evidencias/v1/cierre-08b/logs/gate-reconfirm-rabbit-state.log).

El consumidor registra el callback antes de asignar `this.channel`. Si el broker entrega un mensaje durante ese lapso, el callback retorna sin procesarlo, confirmar ni rechazar. Un auxiliar con el consumidor exacto de Git y `amqplib` 2.0.1 reprodujo ese orden de ejecución en V0, en el punto de control y en mantenimiento. En las tres revisiones se procesó y confirmó la entrega posterior a la asignación del canal. El auxiliar usa un canal simulado. La captura del segundo gate muestra el mismo efecto en el broker real. Se clasifica como defecto preexistente de la restitución Orders → RabbitMQ → Inventory, en un consumidor ajeno a los cuatro módulos generados. [Reproducción por revisión](evidencias/v1/cierre-08b/reportes/cancelacion-reproduccion.json).

### Dictamen y pendientes

- **Bloqueo técnico.** El gate oficial sigue en 11/13 pasos aprobados por corrida, con salida 1 y el último paso omitido en ambas. Los 15 casos de navegador se comprobaron entre el gate y la corrida dirigida. Los siete de `principal` aprobaron juntos. Cerrar V1 requiere autorizar una corrección independiente en el consumidor de cancelación, verificar que cada entrega use el canal que la recibió y repetir el gate con los mismos límites. F08-B conserva el consumidor y la configuración canónica de RabbitMQ.
- **Docker y Git.** Se retiraron los dos proyectos aislados y sus 12 etiquetas. Coincidieron los IDs y arranques de los 24 contenedores principales, los 11 volúmenes y las 22 redes del proyecto. Se retiró el worktree de mantenimiento y su rama conserva la revisión evaluada. La [limpieza del host](evidencias/v1/cierre-08b/limpieza.md) documenta los borrados de las copias desechables y cualquier acción manual. [Inventario antes y después](evidencias/v1/cierre-08b/cotejo-docker.json).
- **F09 y F12.** Quedan listos el punto de control, los oráculos conservados y la matriz comparativa. F09 sigue con autorización separada. F12 deberá distinguir el acuse deliberadamente visible tras completar el último envío, las versiones de seguridad y la sincronización de la prueba. El HTTP 409 histórico conserva sus evidencias y la ventana de concurrencia de Pick & Pack sigue pendiente. RNF-10 requiere el contraste con V2. La ventana de estabilidad de 30 minutos de F08 conserva su revisión original.

## 21. Regresión de cancelación · Fase 08-C

Este apartado conserva el primer punto de control de F08-C, previo al reinicio de Docker Desktop. Los resultados de la reanudación se registran en la sección 22.

**V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.** La rama local `maintenance/mdd-fase-08c-concurrencia` conserva como punto de partida `33afcb6c275a9d9f88ca30ebbc2090575058d413`, árbol `9a954a634c5e92c7a3c478154c19a636d89379e0`. La corrección requiere la reproducción previa con Docker, RabbitMQ y PostgreSQL reales. El motor de Docker quedó detenido y respondió 503 durante la preparación. [Expediente F08-C](evidencias/v1/cierre-08c/README.md) · [Comandos y revisiones](evidencias/v1/cierre-08c/ejecuciones.json).

El manejador puede recibir el evento antes de que se publique el canal en el estado del consumidor. Sale antes de la transacción. En la captura real de F08-B, Orders confirmó la publicación, Logistics conservó `CANCELLED` e Inventory quedó en seis unidades y cero reservas, sin registro del evento procesado. RabbitMQ tenía una entrega sin ACK. Ambos efectos son coherentes con el retorno temprano. El consumidor y la versión de `amqplib` coinciden en V0, el candidato MDD y F08-B. [Reproducción F08-B](evidencias/v1/cierre-08b/reportes/cancelacion-reproduccion.json) · [Captura de PostgreSQL](evidencias/v1/cierre-08b/reportes/cancelacion-sql.json).

La prueba preparada fija el orden con el broker real, mantiene la fila de inventario bloqueada para observar el ACK antes del `COMMIT` y prevé dos entregas concurrentes del mismo evento. Compose resolvió 24 servicios aislados y los auxiliares pasaron análisis sintáctico. La prueba real anterior a la corrección, el cambio de código, las tres ejecuciones posteriores y el gate oficial quedan pendientes. El paso 13 fue omitido por la terminación anticipada de los gates de F08-B. Su suite pasó en ejecución separada y conserva esa clasificación. [Regresión y alcance](evidencias/v1/cierre-08c/README.md#regresión-preparada).

Los pilotos M-01, M-03 y M-05 conservan el código y las evidencias de las revisiones previas. La eventual corrección de cancelación será mantenimiento independiente para la comparación V0/V1/V2. RNF-09 sigue con aprobación y mediciones de retención y recuperación pendientes. RNF-10 requiere V2. La ventana de concurrencia de Pick & Pack sigue abierta y la fase 09 conserva su autorización separada.

## 22. Reanudación y cierre de Fase 08-C

**V1 VALIDADA.** El dictamen aplica a la revisión de mantenimiento `6ef0b35`. La reconfirmación oficial completó los **13/13** pasos en una sola ejecución. Se conserva el primer resultado 12/13 y su fallo de latencia.

### Regresión y corrección

La regresión con RabbitMQ y PostgreSQL reales confirmó que la primera entrega tras reconectar puede llegar antes de que `consume` resuelva. En F08-B el manejador leía un canal todavía nulo y retornaba antes de ejecutar la restitución. El resultado fue 6/7 unidades, cero reservas activas, cero efectos de restitución y una entrega sin ACK. Orders confirmó la publicación al cuarto intento y Logistics conservó `CANCELLED`, versión 1, con HTTP 409 al intentar empacar. La ausencia de efectos de PostgreSQL y del ACK provinieron del mismo retorno temprano. [Regresión real en F08-B](evidencias/v1/cierre-08c/reanudacion/regression-before.json).

La revisión `6ef0b35b661edf74b1cd680c79945353890cba2f`, árbol `1345a9df168f24b43b316b7cb694c40f8d876802`, modifica solo el consumidor de cancelación de Inventory. El callback captura su propio canal. Las confirmaciones se emiten después del `COMMIT` o, si se debe reintentar, después de que RabbitMQ confirme la publicación de reintento. Un fallo del canal no se interpreta como un fallo de la transacción ya completada. Los contratos, la topología, el outbox, la deduplicación y las reglas de negocio conservan su implementación. [Cotejo y comandos](evidencias/v1/cierre-08c/reanudacion/ejecuciones.json).

### Verificaciones locales

| Verificación | Resultado de F08-C |
| --- | --- |
| Inventory, Orders y Logistics | 13/13, 23/23 y 35/35. Lint, typecheck y compilación aprobados en los tres. |
| Contratos relacionados | 7/7 en `phase-six-eventing` y `phase-seven-realtime`. |
| MDD | `mdd:check` aprobado y `mdd:test` 91/91. |
| Auditoría de producción | 11/11, salida 0. Se conservaron los once lockfiles. |
| Compilación de integración | Ocho builds locales para los imports del gate. Doce imágenes de referencia reutilizables y reconstrucción de Inventory desde la revisión corregida. |

[Salidas y duración de verificaciones](evidencias/v1/cierre-08c/reanudacion/ejecuciones.json).

### Regresión posterior con el mismo oráculo

Las tres rondas usaron pedidos, variantes y eventos independientes. En cada ronda se reinició RabbitMQ, se recibió el evento antes de que resolviera `consume` y se bloqueó la fila de stock. La entrega original y dos copias quedaron sin ACK mientras el saldo visible seguía en seis y PostgreSQL no mostraba efectos confirmados. Tras liberar el bloqueo, quedaron siete unidades, cero reservas activas y cero mensajes pendientes. PostgreSQL registró un evento procesado, un movimiento de +1 y una entrada de auditoría. Las dos cancelaciones HTTP concurrentes devolvieron `CANCELLED` con una sola fila lógica del outbox. Logistics conservó `CANCELLED` y el rechazo 409. Orders confirmó la publicación al tercer intento en las tres rondas. [Resultados por ronda](evidencias/v1/cierre-08c/reanudacion/regression-after.json).

### Primer gate oficial de F08-C

La ejecución continua llegó a los 13 pasos. El paso 12 aprobó sus 9 controles en la secuencia original, incluida la restitución posterior al reinicio de RabbitMQ. El paso 13 aprobó cuatro casos, falló en el quinto y omitió el sexto por serialización. El quinto observó las 12 ventas y sus cantidades visibles, y falló en la aserción del p95 de 3.000 ms en Dashboard. El reportero sanitizado conservó la línea de la aserción. La medición exacta se escribe solo al terminar el caso. La ruta de las ventas físicas, los eventos de stock y el código del tablero permanecen idénticos a F08-B. El consumidor corregido procesa eventos de cancelación. Se conserva el fallo y se reconfirma una vez con la revisión, secuencia y umbral originales. [Gate inicial](evidencias/v1/cierre-08c/reanudacion/gate-official.json) · [Paso 12](evidencias/v1/cierre-08c/reanudacion/gate-verification-close-seven.json) · [Paso 13](evidencias/v1/cierre-08c/reanudacion/gate-verification-phases-seven-browser.json).

### Reconfirmación y dictamen

La segunda ejecución de `npm run certify:release -- --skip-stability` aprobó **13/13** con salida 0. El paso 12 pasó sus nueve controles dentro del gate. El paso 13 pasó **6/6**, sumando **15/15** casos Playwright de las tres suites en esa misma secuencia. Dashboard recibió los cambios de stock de 12 ventas físicas, reconectó y mostró el saldo agotado sin retroceder la revisión. El p95 fue de **1.311 ms** frente al umbral de **3.000 ms**. La instalación oficial mantuvo sus puertos, límites, aserciones y orden. La comparación registró iguales manifiestos ejecutables en 11 imágenes. Web se compiló de nuevo desde el mismo código fuente y generó un manifiesto distinto. Ambas corridas conservaron los reportes. El origen de la diferencia temporal del primer gate queda sin establecer. [Gate aprobado](evidencias/v1/cierre-08c/reanudacion/gate-retry-official.json) · [Navegador del paso 13](evidencias/v1/cierre-08c/reanudacion/gate-retry-verification-phases-seven-browser.json) · [Medición](evidencias/v1/cierre-08c/reanudacion/gate-retry-verification-inventory-browser-latency.json) · [Comparación de imágenes](evidencias/v1/cierre-08c/reanudacion/comparacion-imagenes.json).

El resultado de 30 minutos permanece asociado al árbol de F08. El caso serial `principal` 7/7 de F08-B conserva su revisión y sus aserciones de interfaz. F08-C ejercitó la cancelación y sus efectos en la regresión dirigida y en el gate. Los oráculos y los resultados originales quedan disponibles para preparar F09, que requiere su propia autorización.

Se retiraron los proyectos aislados y las etiquetas exactas de F08-C. Al cierre se cotejaron los 24 IDs de contenedores, los 11 volúmenes y las 22 redes principales. Los contenedores principales se encontraban detenidos desde antes de los gates, según las marcas de Docker. El corte de compilación de 8 GiB no se alcanzó tras reanudar. [Aislamiento final](evidencias/v1/cierre-08c/reanudacion/docker-cotejo.json) · [Cronología](evidencias/v1/cierre-08c/reanudacion/main-state-during-gate.json) · [Espacio](evidencias/v1/cierre-08c/reanudacion/almacenamiento.json).

Para F12, la restitución que vuelve a completar el saldo tras reconectar es una diferencia observable de mantenimiento. V0, el candidato MDD `9236355`, F08-B `33afcb6` y F08-C `6ef0b35` conservan sus referencias. V2, RNF-09, RNF-10 y la ventana de concurrencia de Pick & Pack mantienen sus pendientes.
