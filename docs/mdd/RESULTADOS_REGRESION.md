# Resultados de regresión V0, V1 y V2 · Fase 12

## Resumen ejecutivo

**V2 VALIDADA EN EL ALCANCE DE REGRESIÓN.** V2 aprobó 481 pruebas de los once paquetes, la certificación de 13 pasos y la campaña común. V1 y V2 coincidieron en 233 valores distribuidos en ocho reportes. V0 conserva la diferencia de acuse introducida por el mantenimiento, y la restitución corregida se confirmó en V2. Los tres pilotos MDD permanecen operativos.

## Revisiones y alcance

| Revisión | Commit | Árbol Git |
| --- | --- | --- |
| V0 original | `fc297e3c514cd2f0134bfc637f2a018aa6565f75` | `abf1f8b5b6d6940bf5f6999b59a99a5a15783437` |
| MDD previo al mantenimiento | `92363556142b55f23d6c2f8afbfda8cc32b0ca8e` | `f2c576d69df7752fe175dbeb5cd6c1995d6563fe` |
| V1 validada | `6ef0b35b661edf74b1cd680c79945353890cba2f` | `1345a9df168f24b43b316b7cb694c40f8d876802` |
| V2 funcional | `8495031c2620f4800839f443d1347218b335cce1` | `6d4c2eae538c98ee1b4f11719f6ba322d2621b71` |

La rama `feature/mdd-fase-12-regresion` parte del cierre documental F11 `978bc7d`. El candidato MDD sirve para aislar efectos de F08, mediante comparaciones históricas dirigidas. El inventario por rutas y los registros Git preservan modelado F02/F03, infraestructura F04, integraciones F05–F07, mantenimiento F08-B/C, pruebas F09–F11, los dos archivos del refactor de Logistics y documentación. [Identidades](evidencias/f12/revisiones.json) · [Inventario](evidencias/f12/inventario.txt)

| Familia | Identidad y alcance |
| --- | --- |
| Modelado e infraestructura | F02/F03 aportan UML y especificación. `8e31fdc` aporta metamodelos, validadores y generación. |
| Integraciones MDD | `e5b6e2b` conecta M-01, `d8083ea` conecta M-03 y `5c65a41` conecta M-05. `9236355` añade las excepciones de empaquetado necesarias al contexto Docker web. |
| Seguridad | `33afcb6` fija las dependencias corregidas por los avisos registrados. |
| Correcciones funcionales | `6ce91ac` conserva el acuse visible y `6ef0b35` corrige la liquidación de cancelación. El acuse y el consumidor conservan sus blobs corregidos en V2. |
| Correcciones y refuerzo de pruebas | Sincronización de Pick & Pack en F05, comprobación posterior a la entrega en `a28c415`, prueba de Inventory en F09, comprobación de cookies en `8f1d44b` y caracterización en `3770cac`. |
| Refactorización y documentación | `8495031` extrae el mapeo. `978bc7d` cierra F11 con evidencias. F12 añade documentación y arneses de regresión. |

[Identidad de código y oráculos](evidencias/f12/identidad-consumidores.json)

## Campaña común y matriz de casos

Los **seis casos comunes de Playwright** aprobaron en las tres revisiones. Se cuentan cinco casos de perfiles y un caso de cuentas con Mailpit. V2 aprobó cinco casos en la corrida inicial y completó el sexto con un reintento dirigido de USR-01. La primera captura de accesibilidad de ese intento mostró la búsqueda escrita y las facetas todavía sin selección. El reintento conservó los mismos pasos, datos, imagen Web y base. El resultado se clasifica como fallo transitorio de la prueba, con causa exacta sin confirmar. El expediente conserva las dos salidas. [Matriz de casos](evidencias/f12/MATRIZ_DIFERENCIAL.md) · [Original de V2](evidencias/f12/v2/browser.json) · [Reintento](evidencias/f12/v2/retry-USR-01/browser.json)

El observador adicional comparó **233 valores en ocho JSON por par**. V1 y V2 coincidieron en los ocho. V0 coincidió en siete con cada candidata. La diferencia única en el octavo es `ackVisible`, de falso a verdadero. Los tres árboles persistieron la entrega `DELIVERED` versión 5. Los cuerpos HTTP completos de ADMIN y CUSTOMER, el historial, la ubicación, el outbox publicado, el stock y el binding de RabbitMQ resultaron equivalentes en esta muestra. [Diferencial por campo](evidencias/f12/diferencial.json)

## Comparación visual

Se conservan 30 capturas originales de Chromium, diez por revisión, a 1.440 × 1.000 y con el mismo idioma y fixture de artículo. La herramienta compara píxeles RGB sin máscara y registra SHA-256, cantidad de píxeles distintos y rectángulo de diferencia. De diez pares V1/V2, cinco coinciden a nivel de píxel, incluido el acuse de entrega. De diez pares V0/V1 y V0/V2, cuatro coinciden en cada contraste. Frente a V0, el acuse añade 2.758 píxeles dentro del rectángulo del mensaje. Las demás diferencias observadas incluyen folio, hora, latencia de Dashboard, color de interacción del botón y estado transitorio del aviso de venta. Se conservan las imágenes y los diff de Operación, Reparto y Dashboard. Esta evidencia acredita los escenarios capturados en escritorio. [Comparación visual](evidencias/f12/visual.json) · [Acuse V0](evidencias/f12/v0/perfiles/USR-08/vista.png) · [Acuse V2](evidencias/f12/v2/perfiles/USR-08/vista.png)

## Protocolo y entorno

Se conserva el mismo estímulo funcional, fixture y rol para cada unidad comparable. El observador valida HTTP, SQL y RabbitMQ antes de registrar resultados. Las salidas originales se limitan a datos sintéticos de dominio. Se guardan también las variantes con alias consistentes de UUID y tiempos ISO. Los alias preservan igualdad de referencias, claves, nulos, orden del historial y la cronología comprobada. La restauración de inventario, los errores, los eventos perdidos y sus cantidades conservan su significado. [Protocolo fijado antes de ejecutar](evidencias/f12/PROTOCOLO.md)

Se exportó cada revisión en una copia temporal mediante `git archive`. El proyecto Compose de integración usó puertos de loopback, subred 10.246, bases y broker desechables, Mailpit y reinicio entre revisiones. El harness incorpora solamente pruebas F10/F11. Las exclusiones de oráculo se limitaron a observar y afirmar la diferencia intencional del acuse. La prueba de cookies usa la aserción corregida de F10. Se conserva la instalación de cada lockfile y se verifican versiones e integridades antes de compartir una instalación. La instalación previa del workspace se descartó por diferencias detectadas en manifiestos instalados.

Los tres stacks comunes tuvieron 24 contenedores. Entre V1 y V2 solo cambió la imagen de Logistics. El cotejo posterior comparó los 24 contenedores principales y sus marcas de arranque, 11 volúmenes y 22 redes, con huellas iguales. Se retiraron las imágenes, contenedores, volúmenes y redes de F12. C: pasó de 30,67 GB libres al inicio a 27,37 GB al reanudar y 24,80 GB al cierre. Se conservaron fuera del repositorio las copias de trabajo desechables, tras retirar sus archivos de configuración privada. [Inventario de V2](evidencias/f12/v2/runtime.txt) · [Cotejo Docker](evidencias/f12/docker-cierre.json)

## Evidencia histórica que se reutiliza

V0 pasó 364/364 pruebas, lint, tipos y build en los once paquetes, y 14/14 pasos de certificación con estabilidad en F01. V1 pasó el gate oficial 13/13 de F08-C y la regresión dirigida de recuperación 3/3 en la revisión exacta. Los resultados locales reusables de V1 combinan la última ejecución de los paquetes afectados de F08-C y la certificación completa previa de los paquetes cuyos árboles no cambiaron. F09 retestó el mismo código funcional, con tres pruebas adicionales de Inventory y su propia revisión de arnés. Los informes históricos conservan configuración y herramientas. La campaña común F12 es la base del diferencial de las tres revisiones bajo las condiciones contemporáneas. [F01](evidencias/v0/README.md) · [V1](VALIDACION_V1.md#22-reanudación-y-cierre-de-fase-08-c) · [F09](evidencias/f09/README.md)

## Suite completa y construcción de V2

V2 aprobó **481/481 pruebas** con su lockfile en los once paquetes. Web aportó 226 casos Vitest y nueve de Node, mientras los diez servicios aportaron 246. Las 91 pruebas MDD se incluyen en las 481. El recuento independiente de `mdd:test` vuelve a verificar ese subconjunto. Logistics aprobó sus 41 casos, incluidos los 17 de Pick & Pack y los seis de caracterización nuevos. Pasaron lint y tipos en 11/11. Los once builds aprobaron tras reinstalar las dependencias web físicamente en la copia de V2. El primer intento de Turbopack falló al resolver la instalación enlazada de V1 fuera del árbol de V2. La repetición usó el mismo lockfile, fuente y comando `npm run build`. [Resultados por paquete](evidencias/f12/suites.json)

En V1 y V2 aprobaron los cinco comandos MDD, con 91/91 casos cada uno y dos regeneraciones con las mismas siete huellas al final de cada ciclo. La prueba de deriva volvió a aprobar tras regenerar. [Huellas V1](evidencias/f12/v1/local/mdd-initial.txt) · [Huellas V2](evidencias/f12/v2/local/mdd-initial.txt)

## Resultados por versión y certificación

| Revisión | Suite de paquetes | Lint, tipos y build | Gate oficial | Campaña común |
| --- | --- | --- | --- | --- |
| V0 | 364/364 históricas F01 | 11/11 F01 | 14/14 F01, incluida estabilidad | 6/6 y observador en F12 |
| V1 | 472/472 con evidencias por alcance F08-B/C | 11/11 por el mismo cotejo | 13/13 en F08-C | 6/6 y observador en F12 |
| V2 | 481/481 en F12 | 11/11 en F12 tras repetir el build web | 13/13 pasos y 15/15 casos de navegador dentro del gate | 6/6 y observador en F12, incluido el reintento de USR-01 |

El caso de registro y compra se comparte entre la campaña común y el gate. V2 registra 20 casos Playwright únicos entre ambas ejecuciones. El paso 12 del gate V2 aprobó nueve controles con PostgreSQL y RabbitMQ, incluida restitución e idempotencia, carreras por la última unidad y recuperación de Realtime. Las pruebas de navegador añadieron el reabastecimiento en escritorio y móvil, el umbral inclusivo y la bolsa por cuenta. El paso 13 aprobó 6/6. [Gate V2](evidencias/f12/v2/gate.json) · [Paso 12](evidencias/f12/v2/verification-close-seven.json) · [Paso 13](evidencias/f12/v2/verification-phases-seven-browser.json)

## Adaptación MDD y diferencias de mantenimiento

- **M-01**. Los recorridos de F05 cotejaron transición, guardias, 409, persistencia, historial y outbox con la lógica original. La mutación temporal de PP-T02 cambió el resultado en la API y PostgreSQL. La sincronización del fixture de asignación corresponde a pruebas. La ventana de interfaz original continúa abierta. [F05](evidencias/f05/resultado.json)
- **M-03**. El escenario anterior a integrar M-03 coincide con la lógica de Inventory de V0. F06 registró siete resultados iguales antes y después, incluidos umbral nulo, cero, igualdad, disponibilidad por reservas, agotamiento y las restricciones persistentes. F06 verificó que la mutación de igualdad alterara el evento de bajo stock y preservó los artefactos canónicos. [F06](evidencias/f06/resultado.json)
- **M-05**. La primera comparación conservó tres frente a dos intentos de confirmación. Con el intervalo controlado ambas versiones confirmaron al segundo intento, con el mismo resultado normalizado de topología, acceso, confirmación del outbox, ACK, filtrado, DLQ y snapshot. Las combinaciones de despliegue mixto se conservan en F07. [F07](evidencias/f07/comparacion.json)
- **Seguridad**. Los lockfiles de V0 y el candidato original comparten los hallazgos de aquel momento. F08-B actualizó las dependencias y obtuvo cero hallazgos de producción en la auditoría de cierre. V1 y V2 comparten los 11 lockfiles. La evidencia histórica conserva la fecha de consulta de advisories y es independiente de la equivalencia. [Auditoría de F08-B](evidencias/v1/cierre-08b/seguridad.md)
- **Acuse de entrega**. F08-B conserva el mensaje cuando desaparece el último envío de la lista. Es un cambio funcional independiente. F11 comprobó además la paridad por bytes de esa escena de entrega para V1/V2. [Regresión histórica](VALIDACION_V1.md#20-cierre-dirigido--fase-08-b) · [F11](refactorizacion/INFORME_REFACTORIZACION.md#14-equivalencia-observada)
- **Restitución RabbitMQ**. La reproducción anterior al arreglo obtuvo 6 unidades y una entrega sin ACK. La corrección F08-C captura el canal receptor y mantiene la confirmación tras persistencia. La reproducción corregida recuperó 7 unidades, mantuvo idempotencia y confirmó las tres rondas. V2 conserva el blob de ese consumidor y pasó el paso 12 del gate con PostgreSQL y RabbitMQ reales. La restitución alcanzó siete unidades, el segundo intento de cancelación conservó ese saldo y el envío cancelado rechazó el empaque con 409. [Antes](evidencias/v1/cierre-08c/reanudacion/regression-before.json) · [Después](evidencias/v1/cierre-08c/reanudacion/regression-after.json) · [V2](evidencias/f12/v2/verification-close-seven.json)

## Refactorización y artefactos

El cambio funcional de V2 solo extrae mapeo de Logistics. Su caracterización previa está en `3770cac`. F11 comparó 219 valores, con pruebas de nulos y omisiones, redacción de actores, tiempo de la ubicación y evento de tracking. V1/V2 conservan los tres metamodelos, tres PIM, tres PSM, tres M2M, tres M2T, cuatro módulos generados y las 91 pruebas MDD por identidad de blobs. Los consumidores de Inventory y Realtime coinciden y la llamada de Logistics a `evaluateChangeStatus` conserva los argumentos. Las mutaciones se vinculan a sus ejecuciones históricas. [Artefactos](evidencias/f12/artefactos-mdd.txt) · [F11](refactorizacion/INFORME_REFACTORIZACION.md)

## Defectos preexistentes y RNF-09

F09-CRM-01 documenta que la capa de servicio alcanza la transacción con la clave ausente. El archivo de producción de CRM coincide por blob en las tres revisiones. La ventana de Pick & Pack es la carrera entre asignación y versión de empaque, con 409 legítimo como contención. F09-QA-A01 es un defecto de prueba corregido en `8f1d44b`.

El diagnóstico de CRM en V2 reprodujo una llamada a `withTransaction` con la clave ausente. El doble se detuvo antes del acceso a base. El caso conserva su salida fallida esperada y se registra fuera de las suites aprobadas. [Diagnóstico V2](evidencias/f12/v2/crm-f09-diagnostic.log)

RNF-09 queda parcial. F01 observó 1.080 solicitudes sin error en 30 minutos y p95 de 29 ms. En el escenario de 12 ventas de Realtime, F01 observó 1.040 ms, la repetición oficial de V1 F08-C observó 1.311 ms y V2 observó **1.112 ms**, con recuperación del snapshot. Los tres registros se contrastan con la meta propuesta de 3.000 ms en sus entornos. F12 reutilizó la estabilidad de F01 y midió únicamente la latencia y recuperación dirigidas en V2. El ensayo de recuperación de cancelación mide restitución y ACK, con otro alcance que RPO o RTO. Conservan su estado la aprobación de objetivos, la retención de ubicación y la restauración coordinada. [F01](evidencias/v0/README.md#certificación-de-integración) · [Latencia V1](evidencias/v1/cierre-08c/reanudacion/gate-retry-verification-inventory-browser-latency.json) · [Latencia V2](evidencias/f12/v2/verification-inventory-browser-latency.json) · [Objetivos](ARQUITECTURA_MDD.md#rnf-09--objetivos-propuestos-sujetos-a-aprobación)

## Regresiones y dictamen de RNF-10

| Evaluación | Dictamen técnico |
| --- | --- |
| A. Adaptación MDD | Equivalente en los oráculos comprobados de F05–F07 y en los escenarios comunes de F12. |
| B. Mantenimiento | Seguridad histórica, acuse y restitución son cambios independientes. El acuse es la única diferencia observada en el diferencial común. |
| C. Refactorización | Equivalente V1/V2 en los ocho reportes, las superficies HTTP comprobadas y las pruebas de caracterización aplicables. |
| D. Apariencia | Equivalencia en controles y estados visibles de la selección y cinco capturas V1/V2 con igualdad por píxel. Se conserva la diferencia intencional del acuse frente a V0. |
| E. Brechas | Mutaciones MDD se respaldan con sus ensayos previos. V0 carece de generadores. La cobertura visual integral de combinaciones de dispositivo, reloj y animaciones queda abierta. Producción, retención, restauración coordinada y ventana interactiva de Pick & Pack tienen límites propios. |

**RNF-10 parcial**, con equivalencia funcional y evidencia visual reproducible en la selección. La calidad de V2 está validada en el alcance de regresión. No se confirmó una regresión atribuible a F11. El primer intento de USR-01, la resolución del enlace durante el build web y los arranques de Compose conservan sus resultados iniciales y sus reconfirmaciones.

## Preparación para F13

Fijar la revisión funcional V2 y consultar el commit documental de F12 para recuperar la matriz y sus fuentes. Llevar al acta la certificación 13/13, las suites exactas por paquete, la comparación de 233 valores, las diferencias correctivas y la decisión parcial de RNF-09/RNF-10. Mantener abiertas las limitaciones visuales, la carrera del tablero y el contrato de CRM según sus oráculos. La autorización técnica consolidada y cualquier decisión de liberación se reservan para F13.
