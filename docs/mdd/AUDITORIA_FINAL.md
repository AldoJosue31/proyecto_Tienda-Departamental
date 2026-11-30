# Fase 15 · Auditoría técnica y académica independiente

**30 de noviembre de 2026 · Base documental `58c6897` · Código candidato `ffd2687` · Aprobación humana PENDIENTE.**

> Esta auditoría conserva su corte original. Los hallazgos y dictámenes vigentes se actualizan en el [cierre remoto](#cierre-documental-de-certificación-remota-f15).

## 1. Resumen ejecutivo

**LISTO CON OBSERVACIONES para entrega académica. BLOQUEADO POR FALTA DE EVIDENCIA para aprobación técnica. LISTO CON CONDICIONES para publicación.** Tres modelos gobiernan decisiones observables de la tienda preexistente. La auditoría confirmó sus siete salidas y ejecutó 91 pruebas MDD y 14 regresiones CRM/BFF. El principal límite para autorizar el producto es de revisión: la certificación integrada 13/13 corresponde a V2 y el cambio posterior afecta un endpoint usado por dos verificadores de esa certificación. Diez criterios académicos tienen demostración suficiente en su alcance y dos conservan obligaciones pendientes.

## 2. Alcance

F00–F14, mantenimiento F08-B/C y F13-B, y cierre F15 sobre una rama local. Se revisaron los objetos Git, UML, PIM/PSM y generadores, consumidores, SQL, contratos, comparadores, registros de navegador, dependencias, CI y documentación. Las campañas integradas conservan la fecha y el entorno de sus autores. No se operó Docker. Este informe conserva el acta histórica y la decisión reservada al responsable humano. [Encargo](evidencias/f15/prompt-recibido.md)

## 3. Metodología independiente

**Directo (D)** significa que F15 leyó el objeto, ejecutó el comando o reprodujo el cálculo. **Histórico (H)** significa que se inspeccionó una salida original compatible con el código, sin volver a producir el evento. **Pendiente (P)** significa que falta evidencia para el alcance indicado. Por ejemplo, el recálculo de 481 es D y la ejecución de esas 481 es H. El agente principal inspeccionó Git, calidad, CRM, privacidad y coordinación. La revisión automática del entorno rechazó el comando opcional de clon temporal, instalación y limpieza recursiva antes de ejecutarlo. Se contrastó el paquete limpio mediante un archivo Git en memoria. Dos revisores de F15 contrastaron modelos y pruebas por separado. La identidad de un blob acredita el contenido conservado, sin autenticar por sí sola quién hizo la ejecución.

## 4. Revisiones evaluadas

| Función | Commit | Árbol (prefijo) |
|---|---|---|
| V0, referencia local de seguimiento origin/main | fc297e3 | abf1f8b |
| Candidato MDD antes de mantenimiento | 9236355 | f2c576d |
| V1 certificada en F08-C | 6ef0b35 | 1345a9d |
| V2 histórica, refactor y regresión | 8495031 | 6d4c2ea |
| Expediente F12 / implementación CI / cierre F13 | de7165d / ee851df / 2916b7a | ac91e7b / 6fc58e3 / a3024ad |
| Corrección CRM / candidata funcional con regresiones | aa2de15 / ffd2687 | 0e1972e / 9f3432e |
| Cierre F13-B / documentación F14 | 0fc406b / 58c6897 | a374ea0 / df1b27c |

Todos los SHA y árboles declarados coinciden. La revisión propuesta para una entrega pública incluye la documentación de F15 sobre F14. Su contenido ejecutable procede de F13-B. [Identidades completas, padres y diffs](evidencias/f15/inspeccion.json)

## 5. Verificaciones realmente ejecutadas

| Comprobación D | Resultado |
|---|---|
| Git status, log, reflog de main, rev-parse, merge-base, diff, ls-tree y cat-file | Entrada limpia en F14. Identidades, archivos y relaciones contrastados. |
| mdd:check antes de cualquier regeneración, mdd:validate, mdd:test | 7 salidas coincidentes, 6 modelos válidos, 91/91 y compilación de pruebas. Las regeneraciones de la suite usan raíces temporales. |
| Vitest raíz sobre tests/crm-campaign-route.test.ts y Vitest de CRM sobre test/campaign-idempotency-key.test.ts | 8/8 BFF con Vitest 4.1.11 y 6/6 CRM con 3.2.7. Comandos: desde cada paquete, `node node_modules/vitest/vitest.mjs run <ruta de prueba>`. Dependencias locales presentes. |
| Cotejo UML y hashes, métricas AST y comparadores F11/F12, datos crudos, PNG y registros | Inventario, deltas, recuentos y límites en los anexos de modelos y pruebas. |
| Bash extraído del workflow, cuatro resultados requeridos | 1 escenario positivo con salida 0 y 16 negativos con salida 1. |
| Archivo Git limpio de F14 en memoria, enlaces y escaneo de blobs alcanzables | 36/36 destinos de la guía legibles desde el ZIP; 1.812 referencias locales en 30 Markdown principales sin ruta ausente. Inspección heurística del texto y metadatos Word. |

Desde la raíz del expediente original, ejecutar `py -3 -X utf8 docs/mdd/evidencias/f15/verificar.py`. El script requiere los objetos y referencias del expediente local. La [entrega pública](PROCEDENCIA_ENTREGA_PUBLICA.md) conserva la salida archivada y explica cómo solicitar acceso. La salida incluye las referencias locales tal como existen al ejecutar. La rama y el árbol F14 están fijados en los controles de contenido. [Verificador](evidencias/f15/verificar.py) · [Salida archivada](evidencias/f15/inspeccion.json) · [Modelos](evidencias/f15/modelos.md) · [Pruebas](evidencias/f15/pruebas.md)

## 6. Historial y separación de cambios

D. La rama local main apunta a `34ebd81`; el reflog disponible muestra el commit inicial y el cambio de nombre. La referencia local origin/main apunta a V0. No se consultó el remoto. El ancestro común de V1 y V2 es `9236355`. El mantenimiento de V1 se reaplicó en la línea de F09 y el diff `6ef0b35..fbd932c` fuera de docs está vacío. En F09/F10 se añadieron pruebas y se reforzó el oráculo de cookies. La caracterización de Logistics (`3770cac`) precede al refactor. F12 documenta la regresión, `ee851df` agrega CI, `aa2de15` cambia dos fronteras funcionales y `ffd2687` agrega dos pruebas. Los dos cierres posteriores cambian documentación. F14 tocó README y doce rutas docs/mdd; se conservaron las 845 rutas fuera de docs y del README raíz. [Diffs e identidades](evidencias/f15/inspeccion.json)

## 7. Modelado UML

D. 40 fuentes PlantUML emparejadas mediante el cuerpo comprimido dentro del SVG y una fuente Mermaid contrastada por etiquetas. La muestra de los tres pilotos y UC-03 abarca estados, clases, secuencias y actores. El repartidor es una especialización operativa de EMPLOYEE sujeta a asignación. Los estados de preparación, las cardinalidades de existencias y el flujo de evento a socket tienen correspondencias comprobables en código. RF-14, RF-10 y RF-13 enlazan esos elementos con pruebas. El UML apoya comprensión y trazabilidad; el enlace del dibujo al PIM JSON requiere revisión manual. [Muestra, método y límites](evidencias/f15/modelos.md)

## 8. Infraestructura MDD

D. Tres metamodelos delimitan semánticas funcional, estructural y arquitectónica. Tres PIM alimentan sus M2M; los PSM intermedios del mismo piloto alimentan M2T que producen cuatro módulos TS. Los comandos validate, transform, generate, check y test cubren la cadena. El chequeo deriva dos veces en temporal y compara bytes con el inventario. La suite ejercita diagnóstico de entradas inválidas, archivos obsoletos, sobrantes o ausentes, cambios de IDs y sensibilidad al modelo. Las siete huellas canónicas coincidieron antes de las pruebas. Los cuatro módulos tienen consumidores de producción. La generación alcanza tres pilotos. [Implementación y verificación](evidencias/f15/modelos.md)

## 9. Pilotos

| Piloto | D · Punto de decisión actual | H · Consecuencia de la mutación real | Límite |
|---|---|---|---|
| M-01 Logistics | changeStatus usa la política generada dentro de la transacción, con estado, actor, asignación y versión. Persiste versión, historial e hitos/outbox. | Cambiar el origen de PP-T02 lleva de 200/SHIPPED/v4 a 409/PACKING/v3 sin nuevo despacho. | Persiste la ventana de UI entre asignación y sincronización. |
| M-03 Inventory | Funciones de disponible, umbral inclusivo y límites gobiernan proyección, evento y validación. Restricciones PostgreSQL conservan saldos y reservas válidos. | En igualdad, pasar de ≤ a < elimina el evento (1→0), con HTTP 201. La consulta SQL conserva la fila. | La duplicación del predicado en SQL puede desalinear consulta y evento. |
| M-05 Inventory → RabbitMQ → Realtime | Descriptor del productor y binding del consumidor intervienen en outbox, cola, DLQ y emisión Socket.IO. | La mutación cambia cola y DLQ declaradas. En el ensayo controlado hay entrega en segundo intento y convergencia de snapshot/socket. ADMIN y EMPLOYEE admitidos, CUSTOMER y anónimo rechazados. | Identidad, recuperación y persistencia incluyen adaptadores manuales. |

Se cotejaron hashes, valores de salida y predicciones de las mutaciones originales. El cambio causal queda demostrado en la frontera ensayada de cada piloto. [Evidencia por piloto](evidencias/f15/modelos.md)

## 10. Testing y agentes

D/H. El plan y el catálogo relacionan requisito, modelo, particiones, fronteras, transiciones, fixtures y oráculo. F09 conserva 53 fichas únicas: 35 aprobadas, 2 fallidas, 9 bloqueadas y 7 no ejecutadas. Sus suites estándar suman 475 casos ejecutados. El tester propuso 11 casos y ejecutó históricamente 79 (36 Auth, 19 CRM, 24 Notification); las repeticiones con locks no elevan el total. Se cotejaron prompt, logs y registro individual. El registro de sesión local identificado en el expediente contiene metadato agent_path `/root/tester` y comunicaciones con el principal. Se omiten los metadatos personales. La atribución combina ese cotejo directo con los logs históricos.

El oráculo de cookies anterior podía aprobar por vacuidad. El actual exige ambas cookies, una de cada nombre y HttpOnly. CRM exige rechazo antes de transacción o reenvío; las pruebas fallaron históricamente al restaurar individualmente los blobs previos. En la regresión RabbitMQ el saldo esperado de 7 frente al 6 inicial y la cardinalidad de outbox distinguen pérdida y duplicación. [Casos y evolución por fase](evidencias/f15/pruebas.md)

## 11. Simulación de usuarios

D/H. Once consignas y perfiles sintéticos, ejecutados históricamente por el principal mediante Chromium. Ocho casos operativos finales (5+1+2) y cinco controles de cookies separados. F15 inspeccionó guion, resultados, registros de efectos y trece capturas. Contextos separados, Mailpit, estados de reserva, 403 del repartidor ajeno y denegación del socket a CUSTOMER aportan oráculos más fuertes que una captura aislada. El primer intento tuvo dos fallos y se conservó. F10 recuperó cinco fichas pendientes de F09. El cotejo de limpieza archivado respalda el aislamiento. [Muestra por perfil](evidencias/f15/pruebas.md)

## 12. Refactorización

D. El diff de producción de F11 toca exclusivamente shipments.service.ts y shipments.mapping.ts. El servicio mantiene guardias y transacciones; el módulo extraído convierte las filas en respuestas. Se reprodujo el mismo análisis AST en ambas revisiones sobre el conjunto de las dos rutas. Decisiones 100→96, complejidad ciclomática agregada 137→135, máximo 15→12, funciones 37→39 y líneas físicas 428→513. Las comprobaciones repetidas de latitud nula bajan de tres a una. La extracción facilita revisar serialización y privacidad, con el coste de 85 líneas y una frontera adicional. Los 219 valores comparables y la caracterización respaldan el comportamiento muestreado, incluidas propiedades opcionales. [Reproducción y métricas](evidencias/f15/pruebas.md)

## 13. Regresión

D/H. Los once logs de V2 suman 226 Vitest web + 9 Node + 246 servicios = **481/481**. Los 91 MDD ya están incluidos. El certificador local de V2 registró **13/13**, con 15 casos de navegador y sin estabilidad de 30 minutos. Los seis recorridos comunes aprobaron en las tres versiones contando la reconfirmación aislada de USR-01 en V2. Quedaron registrados los fallos de salud iniciales, la reinstalación para el build y el reintento. El cotejo original→normalizado preserva 199 hojas de observación y 34 de perfiles. Coinciden 233/233 V1/V2 y 5/10 PNG byte a byte. El acuse de V0 difiere y la restitución de inventario tiene evidencia propia. Equivalencia funcional observada dentro de esos escenarios, con alcance visual parcial. La certificación conjunta de F13-B sigue sin demostración. [Datos, comparador y diferencias RGB](evidencias/f15/pruebas.md)

## 14. Control de calidad

D. El YAML anterior a F13 es prefijo exacto del actual. Conserva web, matriz de diez servicios e integración secuencial, instalación por lock, lint/tipos/tests/build aplicables y auditoría de once grafos de producción. El script exige resultados utilizables y rechaza altos/críticos. El job mdd valida, comprueba deriva antes de transformar, contrasta Git después de transformar y generar, vuelve a comprobar y ejecuta tests. Un subcomando fallido termina con error. H: los ensayos negativos F13 y la prueba positiva con instalación raíz en F13-B prueban el orden; en instalaciones locales con directorios ignorados de servicios, el control auxiliar de Git llegó a fallar. Las regresiones CRM están dentro de npm test de web y de la celda CRM.

El agregador necesita los cuatro jobs y usa always(). F15 ejecutó su shell literal: éxito conjunto y rechazo de fallo, omisión, cancelación o resultado vacío en cada dependencia. Un workflow cancelado por completo puede quedar cancelado sin ejecutar el agregador. Un push a feature/mdd-* no activa CI. Push habilitado en develop, main y codex/cierre-* con filtros de rutas. Una PR a main o despacho manual del workflow habilitado sobre la ref correspondiente ofrece una vía; no se acreditó una ejecución remota. QG-CR-01 está aprobado. QG-FU-01 y QG-CI-02, más RNF-09/10 según su matriz, impiden aprobación integral. [Workflow](../../.github/workflows/ci.yml) · [Matriz](MATRIZ_CONTROL_CALIDAD.md) · [Ensayos Bash](evidencias/f15/inspeccion.json)

## 15. Seguridad

D/H. En F13-B, siete rechazos HTTP no produjeron transacciones ni escrituras; creación y repetición válidas devolvieron 202 para una campaña y un outbox. Reutilizar la clave para otra petición produjo 409. Datos históricos de PostgreSQL, con cero despachos y directorio sintético. F15 volvió a ejecutar los 14 casos de las dos fronteras. Los verificadores verify-close-four-six y verify-final-phases invocan el endpoint modificado. Sigue pendiente el circuito integrado de esa revisión. El informe de dependencias de F13-B registró 11/11 grafos productivos sin hallazgos y, en el grafo web con desarrollo, uno alto y nueve moderados. QG-SE-02 es seguimiento. La consulta depende del catálogo de avisos a esa fecha; en F15 no se actualizó la base de asesorías. [PostgreSQL](evidencias/f13/cierre-13b/postgres.json) · [Dependencias](evidencias/f13/cierre-13b/seguridad.json)

## 16. Documentación y reproducibilidad

README, informe de 30 apartados, guía de 18 minutos, índice, prompts y matrices distinguen la tienda anterior de las tres integraciones. El expediente conserva decisiones, fallos, comandos y versiones. El plan pide verificar el recorrido desde una copia limpia. F14 registró un archivo Git preparado, revisión de rutas, comandos, reportes y enlaces. Su bitácora explicita que omitió compilación y campañas. F15 comprobó en memoria los 36 destinos de la guía desde el archivo de F14 y los nombres de los cinco comandos; el muestreo de enlaces contó rutas, sin revalidar todos los fragmentos ni ejecutar la modalidad en vivo desde una instalación nueva. Resulta acreditada la navegación del material distribuible. El criterio más amplio de reproducibilidad de instalación y demostración queda **parcial**. [Plan](PLAN_MAESTRO.md) · [Guía](GUIA_DEMOSTRACION.md) · [Registro F14](BITACORA.md#ejecución-mdd-14-01)

## 17. Evaluación académica independiente

Estados referidos a la definición original de cada criterio y a la demostración universitaria. El detalle reproducible para cada fila está en los apartados citados. [Definiciones originales](MATRIZ_CUMPLIMIENTO.md)

| Criterio original | Estado | Evidencia y comprobación independiente | Hallazgo y limitación | Recomendación |
|---|---|---|---|---|
| AC-01 Desarrollo basado en modelos | CUMPLIDO | §§7–9. Inventario, tres PIM, hashes y consumidores. | Tres cadenas operativas; traza UML→JSON manual. | Exponer una regla con su ID desde el diagrama. |
| AC-02 Transformar modelos funcionales, estructurales y arquitectónicos en código | CUMPLIDO | §§8–9. M2M/M2T y mutaciones de los tres tipos. | Cuatro módulos influyen en runtime; hay SQL y adaptadores manuales. | Mostrar el borde de igualdad M-03. |
| AC-03 Automatizar mediante agentes de IA | CUMPLIDO | §10. Prompts, sesiones, entregables, Git y logs. | Hay ejecución y supervisión documentadas; Git solo no atribuye autoría de cada línea. | Mantener la atribución por encargo. |
| AC-04 Ejecutar y validar el software | CUMPLIDO | §§5, 11, 13. Cotejo de logs por versión y ejecución F15 dirigida. | Validación real de versiones históricas; queda pendiente certificar el mantenimiento integrado. | Indicar siempre el SHA mostrado. |
| AC-05 Usar agentes especializados en testing | CUMPLIDO | §10. Sesión, encargo y recálculo 36+19+24. | Tester real, 79 ejecuciones ya incluidas y reconfirmadas. | Conservar los logs por suite. |
| AC-06 Simular usuarios de perfiles distintos | CUMPLIDO | §11. Once consignas, guion, 13 PNG y oráculos. | Perfiles y permisos ejercitados; la generalización a personas reales queda fuera del diseño. | Usar HTTP y estado persistido para explicar las capturas. |
| AC-07 Diseñar y ejecutar casos de prueba | CUMPLIDO | §§10–11. 53 fichas únicas, particiones, límites, estado y regresiones negativas. | Diseño formal y ejecución acreditados con pendientes explícitos por caso. | Conservar el desglose por corte. |
| AC-08 Refactorizar bajo control | CUMPLIDO | §12. Diff, métricas AST reproducidas y 219 valores. | Mejora modesta y localizada; crecen las líneas físicas. | Presentar métricas conjuntas. |
| AC-09 Probar regresión antes y después del refactor | CUMPLIDO | §§12–13. Recuento crudo, comparadores y diferencias PNG. | Regresión pre/post demostrada; 5/10 pares exactos y reintento en V2. | Delimitar equivalencia al protocolo comparado. |
| AC-10 Controlar y autorizar nuevas versiones | PARCIAL | §§14–15. Shell ejecutado, regresiones dirigidas, acta por revisión. | Control implantado; certificación, CI remoto y decisión humana pendientes. | Vincular resultados del candidato y decisión firmada. |
| AC-11 Documentar prompts, scripts, procesos, decisiones y resultados | CUMPLIDO | §§3, 5, 10, 16. Muestreo de instrucciones, scripts, efectos y bitácoras. | Expediente navegable; la evidencia de sesión y los entornos históricos tienen distinta portabilidad. | Mantener comandos y atribuciones sanitizados. |
| AC-12 Presentar el proyecto profesionalmente en GitHub | PARCIAL | §§16, 20. Archivo Git, enlaces, guía y escaneo de historial. | Material preparado localmente; publicación y demostración limpia integral pendientes. | Resolver privacidad y verificar la modalidad elegida. |

## 18. Hallazgos por severidad y prioridad

P1 requiere decisión o evidencia antes de autorizar la finalidad afectada. P2 requiere seguimiento planificado. P3 es una mejora documental. **Críticos confirmados: 0 en el alcance revisado.**

| ID | Severidad / prioridad | Hallazgo | Impacto y cierre comprobable |
|---|---|---|---|
| F15-01 | Alta / P1 | Certificación completa ausente en F13-B | Producto. Ejecutar los pasos obligatorios sobre la revisión entregable y registrar SHA/árbol. |
| F15-02 | Alta / P1 | CI remoto sin evidencia. El push a la rama académica queda fuera de triggers | Producto. Adjuntar ejecución autorizada por una vía admitida y estados de los cuatro jobs. |
| F15-03 | Media / P1 | Publicación pública expone metadatos y rutas documentados, con binarios históricos sin revisión exhaustiva | Publicación. Resolver alcance y aceptación humana antes de distribuir historial y anexos. |
| F15-04 | Media / P1 | Carrera Pick & Pack tras asignar; 409 protege la operación | Producto. Registrar tratamiento humano y prueba con latencia en mantenimiento futuro. |
| F15-05 | Media / P2 | RNF-09 y RNF-10 parciales, con obligaciones operativas y visuales distintas | Producto. Acordar metas, verificar retención, estabilidad, RPO/RTO y escenas/dispositivos. |
| F15-06 | Media / P2 | Avisos de desarrollo, incluido uno alto a fecha de F13-B | Herramientas. Reevaluar el grafo y exposición antes de autorizar el entorno de build. |
| F15-07 | Media / P2 | Predicado de bajo stock duplicado en TS y SQL | Mantenimiento. Mantener prueba de paridad en igualdad, umbral nulo y reservas. |
| F15-08 | Media / P2 | El paquete limpio acredita navegación; falta ensayo completo de instalación y demo en vivo | Académico. Entregar con límite explícito; verificar la modalidad en vivo si se promete reproducibilidad integral. |
| F15-09 | Baja / P3 | Causa del primer fallo USR-01 de V2 abierta | Académico. Conservar ambos reportes y estudiar recurrencia. |

## 19. Limitaciones

P. Sin certificación integrada nueva, run remoto identificable ni firma humana. La instalación local con Node 25 y dependencias presentes difiere del Node 22 de CI. No se repitieron mutaciones con servicios, ensayos de estabilidad, restauraciones, sesiones de navegador completas ni auditoría contra un registro externo. El p95 histórico de 1.112 ms cubre 12 ventas en un entorno local; faltan disponibilidad prolongada, retención y recuperación coordinada sobre la candidata. Número de píxeles distintos y normalización temporal permiten comparar escenas y efectos sin acreditar identidad visual integral ni latencias equivalentes. [Acta](ACTA_CONTROL_CALIDAD.md) · [Detalle F12](evidencias/f15/pruebas.md)

## 20. Riesgos de publicación pública

D. Se inspeccionaron 2.485 blobs únicos alcanzables desde la candidata histórica, de ellos 2.317 de texto bajo el criterio binario del verificador. En el árbol F14 hubo 1.686 blobs únicos. Cero coincidencias para las firmas de clave privada, token de proveedor y JWT comprobadas. Las asignaciones indicativas de password aparecen en 13 blobs históricos y 9 del árbol; la expresión también captura fixtures y código. No certifican una credencial real ni su inocuidad. Se cotejaron la guía de accesos semilla y las exclusiones de entornos locales. El árbol contiene .env.example, 581 archivos .log y 120 PNG. Al revisar también los nombres históricos alcanzables, solo figuró .env.example como archivo de entorno. El filtro de nombres de archivos de autenticación devolvió cero tanto en el árbol como en la historia. Hay logs de aislamiento de credenciales y oráculos de cookies que merecen revisión por contenido.

El escaneo detectó rutas con cuenta en 53 blobs históricos y 34 del árbol. El Word contiene campos de creador y último editor con valor. Git conserva tres identidades de autor en las referencias examinadas. Tres blobs históricos superan o igualan 5 MB; ninguno del árbol F14 alcanza ese tamaño. Se revisaron visualmente las trece capturas F10 para contrastar recorridos. El contenido completo de imágenes, adjuntos de Office, historial y otros formatos binarios requiere revisión humana si va a distribuirse. **Decisión pendiente** sobre divulgar autoría, rutas, fixtures, capturas y logs; definir qué revisión e historial distribuir y quién autoriza. Ningún valor sensible se reproduce aquí. [Escaneo y alcance](evidencias/f15/inspeccion.json) · [Revisión F14](REVISION_PUBLICACION.md)

## 21. Recomendaciones

**Antes de entregar al evaluador:** adjuntar este dictamen y declarar el alcance de la modalidad elegida, el SHA del software, el reintento y las condiciones de acceso al material. Si la entrega exige GitHub público, resolver primero F15-03. Para una demostración en vivo garantizada queda pendiente ensayar su instalación y recorrido desde cero. Para la entrega local con modalidad documental, los expedientes de los tres pilotos permiten explicar los efectos y sus oráculos.

**Antes de aprobar el producto:** completar F15-01/02, acreditar los criterios RNF obligatorios y documentar aceptación o tratamiento de los riesgos residuales por la autoridad. **Opcional para la exposición:** mostrar los 85 renglones adicionales del refactor y usar la igualdad con el umbral como ejemplo del límite real de generación.

## 22. Dictámenes separados

| Decisión | Dictamen | Fundamento |
|---|---|---|
| A · Preparación académica | **LISTO CON OBSERVACIONES** | Los tres pilotos, las regresiones y el rol tester son demostrables. La entrega debe declarar AC-10/12 parciales, modalidad y límites de reproducibilidad. |
| B · Calidad técnica del producto | **BLOQUEADO POR FALTA DE EVIDENCIA** | El rechazo histórico por CRM pierde su causa en F13-B. Permanecen sin acreditar certificación integrada, CI remoto y obligaciones RNF del acta. |
| C · Preparación para publicación | **LISTO CON CONDICIONES** | La distribución documental es navegable. La autorización queda condicionada a la revisión de exposición pública y a una decisión explícita sobre material e historial. |

## 23. Conclusión

F15 cierra el examen independiente del plan académico con observaciones trazables. El resultado más fuerte es causal y acotado: cambiar el modelo modifica una decisión de Logistics, una emisión de Inventory o una topología de Realtime. Para aprobar técnicamente la revisión corregida falta una ejecución integrada atribuible a ella. La autoridad humana conserva la decisión de aprobación y publicación. **Aprobación humana PENDIENTE.**

## Cierre documental de certificación remota F15

| Hallazgo original | Estado en la revisión pública `652828a58ecb65ae5a972205dad1b18832dbe939` |
| --- | --- |
| F15-01 · Certificación integrada ausente | **RESUELTO**. 14/14 controles aprobados para el SHA de la entrega, incluida la estabilidad. QG-FU-01 aprobado. |
| F15-02 · CI remoto sin evidencia | **RESUELTO**. Ejecución `46386192113` asociada al mismo SHA, 14/14 jobs aprobados, incluido Quality Gate. QG-CI-02 aprobado. |
| F15-03 · Privacidad | Se publicó una distribución saneada con custodia local del expediente original. Los reportes nuevos se sometieron a revisión adicional. Conserva las limitaciones del material histórico ya público. |
| F15-04 a F15-09 | Seguimiento original conservado. F15-05 incorpora la estabilidad de 30 minutos acreditada para la candidata pública; quedan obligaciones operativas y visuales. F15-08 mantiene pendiente el ensayo integral desde una copia limpia. |

**Académico · LISTO CON OBSERVACIONES.** Diez criterios cumplidos. AC-10 y AC-12 siguen **PARCIALES** por la autorización humana y el ensayo de demostración integral, respectivamente. [Matriz](MATRIZ_CUMPLIMIENTO.md#cierre-documental-de-certificación-remota-f15)

**Calidad técnica · BLOQUEADO POR FALTA DE EVIDENCIA.** El gate automatizado aprobó. RNF-09 y RNF-10 siguen parciales y la **aprobación humana está PENDIENTE**. [Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15)

**Publicación · LISTO CON CONDICIONES.** Rama y evidencia documental saneada con autorización expresa para este cierre. La custodia del expediente original y las condiciones del material histórico conservan el alcance de la revisión de privacidad. [Procedencia](PROCEDENCIA_ENTREGA_PUBLICA.md) · [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md)
