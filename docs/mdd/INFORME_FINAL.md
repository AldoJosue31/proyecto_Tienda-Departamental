# Desarrollo Basado en Modelos aplicado a una tienda departamental

## 1. Portada

- **Universidad.** Benemérita Universidad Autónoma de Puebla
- **Facultad.** Facultad de Ciencias de la Computación
- **Trabajo.** Informe académico final de Desarrollo Basado en Modelos
- **Asignatura y grupo.** [por completar]
- **Estudiante e integrantes.** [por completar]
- **Matrícula.** [por completar]
- **Profesor.** [por completar]
- **Fecha de entrega.** [por completar]

## 2. Resumen

Se aplicó Desarrollo Basado en Modelos (MDD) a una tienda departamental web existente. Tres modelos editables dieron origen a cuatro módulos TypeScript ejecutados en Logistics, Inventory y Realtime. Las mutaciones controladas demostraron efectos en HTTP y persistencia, en el outbox de stock y en la topología RabbitMQ. F12 registró 481/481 pruebas, 13/13 pasos de certificación y 233/233 valores equivalentes V1/V2 en su muestra. F13-B acreditó la corrección de CRM con pruebas dirigidas. F15 incorporó la certificación remota aprobada de la candidata pública. El dictamen técnico sigue **BLOQUEADO POR FALTA DE EVIDENCIA** por obligaciones de RNF-09 y RNF-10. La aprobación humana está **PENDIENTE**. [Regresión](RESULTADOS_REGRESION.md) · [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md) · [Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15)

## 3. Introducción

V0 es el punto de partida funcional de la tienda. El trabajo académico construyó modelos y transformaciones sobre reglas existentes, integró sus salidas, verificó los efectos y sometió una refactorización acotada a regresión. La numeración F00–F15 corresponde al plan MDD y es independiente de las fases históricas de construcción de la tienda. El alcance académico se apoya en los encargos registrados, el plan maestro y la auditoría inicial. [Encargo antecedente](PROMPTS.md#p-aud-01--auditoría-técnica-original) · [Plan maestro](PLAN_MAESTRO.md) · [Auditoría inicial](../../AUDITORIA_TECNICA.md)

## 4. Planteamiento del problema

La tienda coordina ventas, existencias y entregas entre servicios. Reglas como el paso de un envío al despacho, el umbral de inventario bajo y el enrutamiento de eventos afectan varios puntos del flujo. El problema académico consistió en expresar esas decisiones en modelos verificables y producir desde ellos código integrado, con evidencia de que las reglas canónicas conservaban los contratos observables de referencia. [Decisión de alcance](PLAN_MAESTRO.md#tres-pilotos)

## 5. Justificación

Los pilotos representan comportamiento, estructura y arquitectura. Permiten evaluar si una modificación de modelo se propaga hasta un servicio en ejecución y dónde siguen siendo necesarios oráculos independientes de autorización, persistencia y mensajería. El control de deriva permite detectar cambios accidentales entre modelos y código versionado. [Diseño](ARQUITECTURA_MDD.md) · [Verificaciones de generación](INFRAESTRUCTURA_MDD.md)

## 6. Objetivo general y objetivos específicos

**Objetivo general.** Demostrar la transformación reproducible de modelos validados a código que interviene en tres flujos reales de la aplicación departamental.

- Fijar V0, requisitos, restricciones comerciales y criterios observables.
- Modelar los tres dominios, validar sus entradas y generar artefactos deterministas con trazabilidad.
- Integrar la generación y comprobar paridad dirigida, efectos de mutación y recorridos de usuario.
- Caracterizar la refactorización, comparar revisiones y documentar los controles de calidad, sus resultados y sus pendientes. [Plan](PLAN_MAESTRO.md)

## 7. Alcance

El alcance generado cubre la política de transición de Pick & Pack, cálculos y límites de Inventory y un enlace de eventos de Inventory a Realtime. La UI, la persistencia, el control transaccional y los demás dominios conservan implementación propia. Las correcciones de mantenimiento tienen expedientes separados y las conclusiones de calidad se limitan a sus revisiones y oráculos. [Trazabilidad](MATRIZ_TRAZABILIDAD.md)

## 8. Marco conceptual de MDD

En este proyecto, un metamodelo fija qué elementos, relaciones e invariantes puede declarar un modelo. El PIM expresa las decisiones del dominio y el PSM fija su representación en una plataforma concreta. Una transformación M2M produce el PSM. Una transformación M2T convierte ese PSM en texto TypeScript compilable. La verificación MDD combina conformidad de modelos, generación reproducible y evidencia del código en el flujo normal. UML aporta vistas de análisis y trazabilidad, mientras que las entradas de los generadores son archivos JSON. [Terminología y diseño](ARQUITECTURA_MDD.md)

## 9. Descripción de la aplicación original

V0 ya incluía catálogo con facetas y variantes, alta y sesión de clientes, bolsa, compra online, caja, inventario por sucursal, precios y promociones, pedidos, preparación y seguimiento de envíos, CRM, notificaciones y reportes. ADMIN y EMPLOYEE operan superficies distintas a las de CUSTOMER. El repartidor es un EMPLOYEE sujeto a asignación en el flujo de entrega. [Auditoría de V0](../../AUDITORIA_TECNICA.md) · [Casos de uso](../../models/uml/casos-de-uso/especificaciones.md)

## 10. Arquitectura tecnológica

Next.js 16 y React 19 sirven la web y su BFF. Kong enruta tráfico a diez microservicios NestJS: Auth, Catalog, Inventory, Pricing, Orders, Logistics, CRM, Notification, Analytics y Realtime. PostgreSQL separa la persistencia de los dominios, Redis apoya las lecturas y RabbitMQ transporta eventos. Socket.IO actualiza clientes autorizados. Docker Compose orquesta el entorno. Mailpit captura el correo del perfil universitario. [Arquitectura y contratos](../arquitectura.md)

![Diagrama de componentes de la tienda departamental](../../models/uml/componentes/ARQ-01-componentes.svg)

## 11. Requisitos funcionales y no funcionales

El catálogo de V0 identifica RF-01–17 y RNF-01–10. RF-14 corresponde a envíos y Pick & Pack, RF-10 a inventario y RF-13 al tablero y actualizaciones de stock. Autorización, sesión, idempotencia y recuperación de eventos se trazan a RNF-01–04. Trazas, rendimiento, usabilidad y reproducción se registran en RNF-05–08. RNF-09 exige objetivos y evidencia operativa, y RNF-10 equivalencia funcional y visual en el alcance aprobado. Ambos siguen parciales. [Catálogo de requisitos](../../AUDITORIA_TECNICA.md) · [Matriz por requisito y prueba](MATRIZ_TRAZABILIDAD.md)

## 12. Modelado UML

F02 inventarió 41 diagramas editables y sus 41 representaciones SVG. El catálogo incluye contexto, casos de uso, clases, estados, actividades, secuencias, componentes, eventos, despliegue y vistas de datos. Los IDs permiten pasar de las vistas descriptivas a las reglas ejecutables y sus casos de prueba. [Inventario de F02](MODELADO_UML.md) · [Fuentes y SVG](../../models/uml/README.md) · [Vista de casos de uso](../../models/uml/casos-de-uso/UC-01-general.svg)

## 13. Metamodelos, PIM y PSM

| Metamodelo | Lenguaje de dominio del PIM editable | Representación en el PSM derivado |
| --- | --- | --- |
| [M-01](../../models/metamodels/M-01.ts) | [Estados, actores, guardias y efectos PP-T01–06](../../models/pim/M-01.json) | [Tabla total de estados de Logistics, guardias ordenadas, hitos y fronteras](../../models/psm/M-01.json) |
| [M-03](../../models/metamodels/M-03.ts) | [Existencia por variante/sucursal, reservas, disponibilidad, umbral y reglas INV-01–07](../../models/pim/M-03.json) | [Columnas, operaciones, límites de DTO y restricciones de persistencia](../../models/psm/M-03.json) |
| [M-05](../../models/metamodels/M-05.ts) | [Productor, evento versionado, suscripción lógica, rechazo y proyección](../../models/pim/M-05.json) | [Envelope, exchange, colas, binding y parámetros de lectura y Socket.IO](../../models/psm/M-05.json) |

TypeScript y Zod formalizan estructura y restricciones semánticas. Los diagramas sirven como referencia y los PIM JSON son la entrada editable. Los PSM también tienen esquemas, de modo que el emisor verifica sus entradas independientemente de los PIM. [Normas de los metamodelos](ARQUITECTURA_MDD.md#5-diseño-de-metamodelos)

## 14. Transformaciones M2M y M2T

```mermaid
flowchart LR
  RF[Requisitos] --> PIM[Modelos PIM]
  PIM --> M2M[Transformación M2M]
  M2M --> PSM[Modelos PSM]
  PSM --> M2T[Transformación M2T]
  M2T --> TS[TypeScript generado]
  TS --> S[Integración en microservicios]
  S --> P[Ejecución y pruebas]
```

M2M traduce guardias y aristas de envío, resuelve referencias y operadores estructurales, y deriva claves y nombres de colas por versión. M2T materializa esas decisiones en tipos, constantes y funciones. Las reglas y elementos retienen IDs en el PSM y en comentarios de las salidas. Por ejemplo, RF-10 → INV-04 → `functions.isLowStock` → `stock-rules.generated.ts` → `InventoryService.enqueueStockEvents` → T-M-03-01. [Transformaciones versionadas](../../models/transformations) · [Cadena de trazas](MATRIZ_TRAZABILIDAD.md#cadena-ejecutable--fase-04)

## 15. Generación automática de código

Las cuatro salidas son [pick-pack.generated.ts](../../services/logistics-service/src/generated/pick-pack.generated.ts), [stock-rules.generated.ts](../../services/inventory-service/src/generated/stock-rules.generated.ts), [stock-event.generated.ts](../../services/inventory-service/src/generated/stock-event.generated.ts) y [stock-binding.generated.ts](../../services/realtime-service/src/generated/stock-binding.generated.ts).

| Comando desde la raíz | Función |
| --- | --- |
| `npm run mdd:validate` | Valida tres PIM y los PSM conocidos presentes. |
| `npm run mdd:transform` | Transforma los PIM y escribe los tres PSM. |
| `npm run mdd:generate` | Emite los cuatro módulos TypeScript desde los PSM. |
| `npm run mdd:check` | Deriva dos veces las siete salidas en memoria, comprueba bytes y detecta faltantes, cambios y extras. |
| `npm run mdd:test` | Ejecuta Vitest de MDD y comprueba tipos. |

El formato canónico ordena claves y conjuntos, conserva tuplas y guardias ordenadas y usa UTF-8 con LF. Las salidas evitan datos variables como rutas y fechas de generación. F04 comparó dos regeneraciones y una copia limpia, y F12 reconfirmó la igualdad de las siete huellas. La deriva se ensayó con archivos ausentes, alterados, extra y con un PSM válido pero desactualizado. [Infraestructura y resultados](INFRAESTRUCTURA_MDD.md) · [Huellas F12](evidencias/f12/artefactos-mdd.txt)

## 16. Integración de los tres pilotos MDD

### M-01 · Pick & Pack

El PIM declara `["PP-T02","PACKING","SHIPPED","shipped"]`. La política generada contiene `PACKING: ["SHIPPED"], // PP-T02`. `ShipmentsService.changeStatus` evalúa la política sobre hechos de la fila bloqueada, conserva las excepciones del contrato y orquesta persistencia, historial y publicación. En la mutación F05 se cambió el origen de PP-T02 a PENDING. Con el mismo PATCH y versión vigente, la política canónica devolvió 200 y persistió SHIPPED versión 4. La mutada devolvió 409 `INVALID_SHIPMENT_TRANSITION` y conservó PACKING versión 3. [PIM](../../models/pim/M-01.json) · [Consumidor](../../services/logistics-service/src/shipments/shipments.service.ts) · [Diagrama de estados](../../models/uml/estados/M-01-pick-pack.svg) · [Mutación](evidencias/f05/resultado.json)

### M-03 · Inventory

El PIM declara `"low":["falseWhenNull","le","available","reorderPoint"]`. La salida contiene `return reorderPoint !== null && available <= reorderPoint;`. Inventory llama los cálculos en la conversión de stock y al decidir eventos del outbox. Los DTO importan límites generados y PostgreSQL conserva sus restricciones y flujo transaccional. En F06 coincidieron las siete filas del diferencial SQL/TypeScript. Al volver estricto el umbral en una copia temporal, la igualdad dejó de emitir el evento de bajo stock que aparecía con la regla inclusiva. [PIM](../../models/pim/M-03.json) · [Piloto y consumidores](PILOTO_M03_INVENTORY.md) · [Diagrama de clases](../../models/uml/clases/M-03-inventario.svg) · [Mutación](evidencias/f06/resultado.json)

### M-05 · Inventory, RabbitMQ y Realtime

El PIM declara `"subscription":["EVT-B02","Realtime","inventory-stock"]`. La salida de Realtime contiene `routingKey: "inventory.stock.changed.v1"` y `socketEvent: "stock.updated"`. Inventory usa el contrato generado para el outbox. Realtime usa el descriptor para declarar el binding, consumir con ACK manual y emitir al personal autorizado. En F07 la mutación cambió el nombre lógico a `inventory-stock-prueba`. El broker declaró las colas derivadas principal y DLQ, encaminó los rechazos y conservó la actualización por socket con el contrato del productor intacto. [PIM](../../models/pim/M-05.json) · [Implementación y compatibilidad](PILOTO_M05_RABBITMQ_REALTIME.md) · [Secuencia](../../models/uml/secuencia/SEQ-06-inventory-rabbitmq-realtime.svg) · [Mutación](evidencias/f07/mutated.json)

## 17. Participación de agentes de inteligencia artificial

Codex desempeñó secuencialmente análisis, modelado, integración, validación, simulación, refactorización, calidad y documentación. F08 registró los subagentes `comparacion` y `principal` para revisión y preparación. En F09, el subagente real `/root/tester` diseñó once propuestas y obtuvo 36/36 en Auth, 19/19 en CRM y 24/24 en Notification. Identificó la debilidad del oráculo de cookies y priorizó verificar la clave de campaña. El principal reconfirmó 79/79 con los locks y confirmó el defecto CRM con un reproductor propio. El registro deja sin atribuir el modelo y esfuerzo concretos del tester. F10 registró un agente principal y cero subagentes. Los once usuarios son perfiles ficticios instrumentados con scripts. Los permisos para corregir se vinculan a los encargos y la decisión de entrega queda bajo aprobación humana. [Prompts y atribución](PROMPTS.md) · [Informe del tester](pruebas/INFORME_AGENTE_TESTER.md) · [Once consignas](evidencias/simulacion-usuarios/prompts-perfiles.md)

## 18. Diseño y ejecución de pruebas

F01 fijó la línea base sobre los blobs de V0. F04–F07 combinaron validación, contratos de tipos, pruebas de reglas, SQL y oráculos dirigidos de runtime. F09 catalogó 53 casos con precondiciones, datos, expectativas y resultado, y ejecutó además suites locales. F11 añadió caracterización de Logistics antes del refactor. Playwright verificó navegación, roles y cambios de estado. HTTP, WebSocket, PostgreSQL y RabbitMQ aportaron oráculos de efectos cuando una captura por sí sola era insuficiente. Los ensayos que escriben datos usaron entornos aislados y fixtures sintéticos. [Plan](pruebas/PLAN_PRUEBAS.md) · [Casos formales](pruebas/CATALOGO_CASOS_PRUEBA.md) · [Registros F09](evidencias/f09/README.md)

## 19. Simulación de usuarios

F10 cubrió visitante, clientes en distintos estados, personal de caja e inventario, preparador, repartidores con y sin asignación, administración y cliente sin permisos operativos. Los once perfiles se completaron mediante ocho casos Playwright únicos y cinco controles independientes del oráculo de cookies. Hay 13 capturas. Dos reintentos de guion esperaron confirmación de ubicación y cierre de sesión. RabbitMQ también requirió reconfirmar el arranque tras recuperarse. [Resultados por perfil](pruebas/SIMULACION_USUARIOS.md) · [Tablero Pick & Pack](evidencias/simulacion-usuarios/USR-07/vista.png) · [Reabastecimiento](evidencias/simulacion-usuarios/USR-06/reabastecimiento.png)

![Dashboard del escenario sintético de actualización de stock USR-10](evidencias/simulacion-usuarios/USR-10/vista.png)

## 20. Refactorización

F11 caracterizó respuestas en `3770cac` y extrajo el mapeo de Logistics en `8495031`. La conversión de detalles, actores y ubicación pasó a un módulo comprobable con datos planos. Se preservaron nulos y omisiones, redacción por audiencia, orquestación de `changeStatus` y contratos del outbox. En dos rutas, las decisiones sintácticas bajaron de 100 a 96, la complejidad máxima de 15 a 12 y las líneas físicas subieron de 428 a 513. Coincidieron 219 valores en seis reportes del contraste F11. [Diseño previo](evidencias/f11/diseno-previo.md) · [Refactor y métricas](refactorizacion/INFORME_REFACTORIZACION.md)

## 21. Comparación V0, candidato, V1, V2 y mantenimiento

| Revisión | Commit | Árbol Git | Aportación y resultado |
| --- | --- | --- | --- |
| V0 original | `fc297e3c514cd2f0134bfc637f2a018aa6565f75` | `abf1f8b5b6d6940bf5f6999b59a99a5a15783437` | Tienda preexistente. F01 obtuvo 364/364 y 14/14 en el gate. La suite adicional reprodujo un 409. [V0](evidencias/v0/README.md) |
| Candidato MDD anterior al mantenimiento | `92363556142b55f23d6c2f8afbfda8cc32b0ca8e` | `f2c576d69df7752fe175dbeb5cd6c1995d6563fe` | Tres pilotos y contexto Docker web corregido. F08 obtuvo 472 pruebas locales y 14/14 pasos aislados. La auditoría de producción y el acuse adicional conservaron sus fallos. [F08](VALIDACION_V1.md) |
| V1 validada | `6ef0b35b661edf74b1cd680c79945353890cba2f` | `1345a9df168f24b43b316b7cb694c40f8d876802` | Acuse, dependencias y consumidor de cancelación corregidos. Gate F08-C 13/13 después de un 12/13. [Cierre V1](evidencias/v1/cierre-08c/README.md) |
| V2 refactorizada | `8495031c2620f4800839f443d1347218b335cce1` | `6d4c2eae538c98ee1b4f11719f6ba322d2621b71` | Refactor de Logistics. F12 obtuvo 481/481, 13/13 y 233 valores V1/V2 equivalentes. F13 conservó el rechazo histórico por CRM. [F12](RESULTADOS_REGRESION.md) · [Acta F13](ACTA_CONTROL_CALIDAD.md) |
| Mantenimiento F13-B verificado | `ffd26879e973895bc480cbf255905131827c5b8a` | `9f3432e4aaa6d5d5f1d1677ee6aa8ea02c0efb42` | Corrección CRM y regresiones estándar. QG-CR-01 aprobado. Certificación completa de esta revisión pendiente. [F13-B](evidencias/f13/cierre-13b/README.md) |
| Cierre documental de F13-B | `0fc406bf5d1178b6bf0516a096eafebacb931a16` | `a374ea006e878a209e65cf6c4049fdcd374b88d9` | Expediente de la revisión verificada y base de F14. [Acta de reevaluación](ACTA_CONTROL_CALIDAD.md#reevaluación-f13-b) |

En F12 se compararon ocho JSON y seis recorridos comunes aprobados por revisión tras reconfirmar el perfil USR-01 de V2. Frente a V0, el acuse visible es la diferencia del diferencial común de 233 valores. La restitución de Inventory corresponde a su verificación dirigida y al gate. De diez pares de escritorio V1/V2, cinco fueron idénticos a nivel de píxel. Las demás escenas conservan diferencias y límites de comparación. [Diferencial](evidencias/f12/diferencial.json) · [Visual](evidencias/f12/visual.json)

## 22. Correcciones independientes de mantenimiento

| Corrección | Cambios y comprobación |
| --- | --- |
| Seguridad de dependencias | F08-B `33afcb6`, incorporada en `472a271`. La auditoría de producción pasó del 0/11 de V0/candidato al 11/11 registrado en mantenimiento. |
| Acuse de entrega | `6ce91ac` y prueba `a28c415`, incorporados como `edda4e6` y `5115599`. La UI retiene el acuse al vaciarse la lista y la entrega persistida sigue comprobable. |
| Consumidor RabbitMQ | `6ef0b35`, incorporado como `fbd932c`. El mensaje de cancelación se liquida en su canal de entrega. La regresión pasó de 6/7 unidades y un mensaje sin ACK a 3/3 ejecuciones dirigidas aprobadas. |
| Oráculo de cookies | `8f1d44b`. La prueba exige las dos cookies de sesión con HttpOnly. La corrección afecta el oráculo de pruebas. |
| Idempotencia CRM | `aa2de15` y regresiones `ffd2687`. BFF y CRM rechazan ausencia o blanco con HTTP 400. Se verificaron el rechazo sin escrituras, el replay válido y el 409 ante reutilización con un cuerpo distinto. |

Estas intervenciones y la extracción de mapeos de Logistics conservan sus propias motivaciones y comparaciones. [F08-B](evidencias/v1/cierre-08b/README.md) · [F08-C](evidencias/v1/cierre-08c/README.md) · [Oráculo F10](evidencias/simulacion-usuarios/cookies-chromium.json) · [CRM](evidencias/f13/cierre-13b/README.md)

## 23. Control de calidad e integración continua

F13 cerró en `2916b7a` con controles implantados en `ee851df` y evidencia base F12 `de7165d`. El job `mdd` comprueba modelos, deriva, regeneración y pruebas. El job `quality-gate` exige éxito de `web`, `services`, `release-integration` y `mdd`. La certificación remota configurada incluye el paso de estabilidad. F13 comprobó localmente el flujo y las condiciones de fallo del agregador. GitHub Actions certificó la candidata pública `652828a58ecb65ae5a972205dad1b18832dbe939` (árbol `9b9c3a662d231a5408ce4634a5da9052cc51ec58`) en la ejecución `46386192113`. Aprobaron los 14 jobs y los 14 controles integrados con estabilidad. F15-01 y F15-02 quedaron resueltos en ese alcance. El acta consolida evidencia automática, defectos, requisitos parciales y aprobación humana. [Workflow](../../.github/workflows/ci.yml) · [Quality Gate](QUALITY_GATE.md) · [Matriz de criterios](MATRIZ_CONTROL_CALIDAD.md)

## 24. Resultados cuantitativos

| Fase y revisión | Resultados consolidados del alcance |
| --- | --- |
| F01 · V0 | 364/364 pruebas locales. Gate 14/14, con 15 casos Playwright y 1.080 solicitudes sin error durante 30 minutos. Suite adicional serial: 3 aprobados, 1 fallido y 3 omitidos en cada ejecución. [Expediente](evidencias/v0/README.md) |
| F04–F07 · generación e integración | 89/89 MDD en F04 y 91/91 en F07 tras dos negativos adicionales. F05 35/35 Logistics y dos casos dirigidos, F06 13/13 Inventory y 7/7 escenarios, F07 13/13 Inventory, 16/16 Realtime y 9/9 contratos finales. [F04](INFRAESTRUCTURA_MDD.md) · [F05](PILOTO_M01_PICK_PACK.md) · [F06](PILOTO_M03_INVENTORY.md) · [F07](PILOTO_M05_RABBITMQ_REALTIME.md) |
| F08–F08-C · candidato y V1 | Candidato 472 pruebas y gate 14/14. F08-B acreditó 11/11 auditorías de producción y 7/7 de la suite adicional, con dos bloqueos del consumidor en el gate. F08-C pasó 13/13 tras reconfirmar latencia y 3/3 en la regresión de recuperación. [Validación V1](VALIDACION_V1.md) |
| F09 · arnés formal | 53 catalogados: 35 aprobados, 2 fallidos, 9 bloqueados y 7 no ejecutados. Las suites locales sumaron 475/475 en la campaña. [Ejecuciones](evidencias/f09/README.md) |
| F10 · V1 con arnés de simulación | Once perfiles, ocho casos Playwright únicos, cinco controles de cookies y 13 capturas. [Simulación](pruebas/SIMULACION_USUARIOS.md) |
| F11 · pre/post | Cada lado aprobó 41 pruebas Logistics, 18 de contratos, 91 MDD y dos casos Chromium. Los 219 valores de la muestra coinciden. [Informe](refactorizacion/INFORME_REFACTORIZACION.md) |
| F12 · V2 histórica | 481/481 = 226 Vitest web + 9 Node + 246 servicios. Incluye las 91 MDD. Lint, tipos y builds 11/11 tras reinstalar físicamente dependencias web para repetir el build. Certificación 13/13 con 15/15 Playwright del gate. Diferencial V1/V2 233/233. [Suites](evidencias/f12/suites.json) · [Gate](evidencias/f12/v2/gate.json) |
| F13-B · mantenimiento | CRM 25/25, contrato web dirigido 13/13, web estándar 234 Vitest y 9 Node, MDD 91/91 en reconfirmación, seguridad de producción 11/11. HTTP y PostgreSQL acreditaron siete rechazos sin efectos y replay/conflicto dirigido. [Controles](evidencias/f13/cierre-13b/controles-locales.json) · [PostgreSQL](evidencias/f13/cierre-13b/postgres.json) |

| F15 · candidata pública | CI 495/495 de paquetes (234 Vitest web, 9 Node y 252 servicios); 91 MDD repetidas en su job, 15/15 Playwright dentro del gate y 14/14 jobs y controles integrados. Estabilidad 30 min y 5 ms, 1.080 HTTP 200, cero errores, p50 16 ms, p95 30 ms y p99 41 ms. Inventario hasta el Dashboard, p95 1.921 ms en 12 ventas sintéticas. [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md) |

Las suites globales, sus subconjuntos, los casos de navegador y los reintentos conservan sus propios denominadores. Un paso de gate puede contener una suite, y un caso puede cubrir varios perfiles.

## 25. Defectos y riesgos residuales

F09-CRM-01 está **corregido** y QG-CR-01 **aprobado** para `ffd2687`. Sigue abierta la ventana interactiva de Pick & Pack entre asignación y actualización de la versión del tablero. Los hallazgos de dependencias de desarrollo continúan en seguimiento: en F13-B se registraron uno alto y nueve moderados para el grafo web con desarrollo. La auditoría histórica de producción de ese mantenimiento registró cero hallazgos. El dictamen consolidado sigue **BLOQUEADO POR FALTA DE EVIDENCIA**. La aprobación humana sigue **PENDIENTE**. [Defectos](pruebas/REGISTRO_DEFECTOS.md) · [Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15)

## 26. Limitaciones

RNF-09 conserva pendientes metas aprobadas, retención y restauración coordinada con RPO/RTO. La estabilidad de la revisión pública cubre 30 minutos de lecturas del stack aislado. RNF-10 conserva la cobertura de dispositivos y estados fuera de la muestra y las escenas transitorias con condiciones por normalizar. F12 acreditó el protocolo local de 13 pasos sin estabilidad de 30 minutos. Las mutaciones y perfiles cubren fixtures y fronteras definidos. La revisión de publicación conserva las limitaciones de los metadatos y evidencias históricas. [Matriz de calidad](MATRIZ_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) · [Revisión de publicación](REVISION_PUBLICACION.md)

## 27. Cumplimiento de los objetivos académicos

AC-01/02 se respaldan con generación y consumo efectivo en tres pilotos. AC-03/05 se respaldan con la atribución de agentes y el registro de F09. AC-04/06/07 se sustentan en ensayos por revisión y recorridos sintéticos. AC-08/09 tienen evidencia de refactor y contraste acotados. AC-10 es parcial porque el control de versiones está acreditado y la autorización humana sigue pendiente. AC-11 está cumplido. AC-12 es parcial porque la presentación ya está disponible en GitHub y sigue pendiente el ensayo integral desde copia limpia. El balance académico es **LISTO CON OBSERVACIONES**, con diez criterios cumplidos y dos parciales. [Matriz académica](MATRIZ_CUMPLIMIENTO.md#cierre-documental-de-certificación-remota-f15)

## 28. Conclusiones

La evidencia enlaza tres requisitos con modelos, transformaciones, código ejecutado y resultados medidos. Las mutaciones sirven como demostración causal y la regresión documenta equivalencia donde hubo observación comparable. La separación de mantenimiento, refactorización y control de calidad permite defender qué cambió y qué revisión sustenta cada afirmación.

## 29. Trabajo futuro

Para la exposición queda completar los datos de portada, elegir la modalidad y preparar los anexos sobre los tres pilotos, la regresión, el CI y sus límites. Para comprometer una demostración en vivo queda pendiente el ensayo integral desde una copia limpia. El producto conserva el tratamiento de Pick & Pack, el seguimiento de herramientas de desarrollo y las obligaciones operativas y visuales de RNF-09/RNF-10. [Guía](GUIA_DEMOSTRACION.md) · [Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15)

## 30. Referencias y anexos

- [Auditoría técnica de la aplicación original](../../AUDITORIA_TECNICA.md) · [Arquitectura y contratos de la tienda](../arquitectura.md) · [Documento de la entrega original](../Proyecto_Universitario_Tienda_Departamental_Final.docx)
- [Plan maestro](PLAN_MAESTRO.md) · [Decisiones](DECISIONES.md) · [Bitácora](BITACORA.md) · [Prompts utilizados](PROMPTS.md)
- [Índice de evidencias y recursos visuales](INDICE_EVIDENCIAS.md) · [Guía de demostración](GUIA_DEMOSTRACION.md)
- [Resultados de regresión](RESULTADOS_REGRESION.md) · [Acta de calidad y reevaluación](ACTA_CONTROL_CALIDAD.md)
