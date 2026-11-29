\# FASE 09 — Agente tester especializado y diseño formal de casos de prueba\
\
\## 1. Contexto\
\
Las fases 00 a 08 ya fueron completadas.\
\
La versión V1 de mantenimiento fue técnicamente validada después de resolver los bloqueos de las fases 08-B y 08-C.\
\
Referencias Git:\
\
\- Candidato MDD original: 9236355.\
\- Mantenimiento F08-B: 33afcb6.\
\- Revisión funcional validada: 6ef0b35b661edf74b1cd680c79945353890cba2f.\
\- Árbol validado: 1345a9df168f24b43b316b7cb694c40f8d876802.\
\- Cierre documental: 2bc83a3.\
\
Resultados recientes:\
\
\- Gate oficial: 13/13 en una misma ejecución.\
\- Playwright del gate: 15/15.\
\- Pruebas MDD: 91/91.\
\- Pruebas dirigidas de servicios: 71/71.\
\- Contratos: 7/7.\
\- Auditoría de producción: 11/11.\
\- Recuperación de RabbitMQ y restitución de inventario: 3/3.\
\- Los tres pilotos MDD permanecen integrados.\
\
Lee:\
\
\- AGENTS.md.\
\- AUDITORIA_TECNICA.md.\
\- docs/mdd/ESTADO_PROYECTO.md.\
\- docs/mdd/PLAN_MAESTRO.md.\
\- docs/mdd/VALIDACION_V1.md.\
\- docs/mdd/MATRIZ_TRAZABILIDAD.md.\
\- docs/mdd/MATRIZ_CUMPLIMIENTO.md.\
\- Los informes de los tres pilotos.\
\- Las evidencias relevantes de V0 y V1.\
\
No repitas la auditoría técnica ni las fases anteriores.\
\
\## 2. Protección del proyecto\
\
Verifica el estado real de Git.\
\
Crea una rama local feature/mdd-fase-09-testing, o equivalente no conflictivo, a partir de la revisión que contiene el cierre documental y la versión funcional validada.\
\
Conserva las referencias históricas de V0, del candidato MDD original y de las revisiones de mantenimiento.\
\
No sobrescribas cambios ajenos.\
\
No realices push ni merge a main.\
\
\## 3. Rol principal\
\
Actúa como responsable sénior de aseguramiento de calidad de software, especializado en:\
\
\- Testing funcional.\
\- Diseño de casos de prueba.\
\- Pruebas de caja negra y caja blanca.\
\- Partición de equivalencias.\
\- Análisis de valores límite.\
\- Tablas de decisión.\
\- Transición de estados.\
\- Pruebas de contratos.\
\- Seguridad y autorización.\
\- Concurrencia.\
\- Sistemas distribuidos.\
\- Desarrollo Basado en Modelos.\
\
El objetivo es establecer un proceso formal de testing basado en los requisitos y modelos existentes, con casos reproducibles y evidencias verificables.\
\
\## 4. Delegación a un agente tester\
\
Si el entorno de Codex permite crear subagentes reales, utiliza un subagente especializado en testing.\
\
Asígnale responsabilidades concretas:\
\
\- Revisar los requisitos y modelos pertinentes.\
\- Identificar riesgos y brechas de cobertura.\
\- Diseñar casos de prueba independientes.\
\- Ejecutar pruebas específicas.\
\- Analizar resultados.\
\- Reportar defectos con evidencias.\
\- Proponer prioridades de testing.\
\
El agente principal deberá revisar y validar los resultados del subagente.\
\
Registra:\
\
\- Identificador del subagente, si está disponible.\
\- Prompt exacto utilizado.\
\- Objetivo.\
\- Modelo y esfuerzo, si se conocen.\
\- Herramientas utilizadas.\
\- Archivos inspeccionados.\
\- Casos diseñados.\
\- Pruebas realmente ejecutadas.\
\- Resultados.\
\- Hallazgos.\
\- Limitaciones.\
\
No inventes identificadores ni actividades de agentes.\
\
Si no existe capacidad real de delegación, desempeña el rol de tester secuencialmente y documenta expresamente esta limitación.\
\
Evita utilizar múltiples subagentes cuando uno sea suficiente.\
\
\## 5. Inventario de pruebas existentes\
\
Construye un inventario de las pruebas disponibles en:\
\
\- Aplicación web.\
\- Diez microservicios.\
\- Infraestructura MDD.\
\- Pruebas de contratos.\
\- Playwright.\
\- Certificación funcional.\
\- Pruebas de integración.\
\- Pruebas de regresión de las fases 05 a 08-C.\
\
Distingue las 364 pruebas originales, las pruebas añadidas posteriormente y las ejecuciones dirigidas de mantenimiento.\
\
No sumes resultados de distintas ejecuciones como si fueran casos únicos.\
\
Determina qué pruebas pueden reutilizarse y qué requisitos carecen de cobertura suficiente.\
\
No crees pruebas redundantes únicamente para aumentar su cantidad.\
\
\## 6. Plan formal de pruebas\
\
Genera:\
\
docs/mdd/pruebas/PLAN_PRUEBAS.md\
\
Incluye:\
\
1\. Objetivos.\
2\. Alcance.\
3\. Estrategia.\
4\. Entorno.\
5\. Roles y responsabilidades.\
6\. Técnicas de diseño.\
7\. Datos de prueba.\
8\. Riesgos.\
9\. Priorización.\
10\. Criterios de entrada.\
11\. Criterios de salida.\
12\. Gestión de defectos.\
13\. Trazabilidad.\
14\. Limitaciones.\
15\. Estrategia de automatización.\
\
Prioriza los requisitos RF-01 a RF-17 y los RNF documentados.\
\
Conserva sus identificadores originales.\
\
\## 7. Diseño de casos de prueba\
\
Diseña una matriz formal que cubra los requisitos comprobables de la plataforma.\
\
Prioriza:\
\
\### Autenticación y usuarios\
\
\- Registro válido e inválido.\
\- Verificación de correo.\
\- Inicio de sesión.\
\- Credenciales incorrectas.\
\- Sesiones y permisos.\
\- Acceso no autorizado.\
\
\### Catálogo y compra en línea\
\
\- Consulta de productos.\
\- Búsqueda y filtros.\
\- Carrito.\
\- Cantidades válidas e inválidas.\
\- Disponibilidad.\
\- Compra.\
\- Cancelación.\
\
\### Venta física\
\
\- Operaciones de caja.\
\- Registro de ventas.\
\- Actualización de existencias.\
\- Restricciones de acceso.\
\
\### Inventory — M-03\
\
\- Existencias y reservas.\
\- Inventario suficiente.\
\- Inventario bajo.\
\- Inventario agotado.\
\- Igualdad en el umbral.\
\- Umbral nulo.\
\- Cantidades inválidas.\
\- Operaciones concurrentes.\
\
\### Pick & Pack — M-01\
\
\- Transiciones permitidas.\
\- Transiciones prohibidas.\
\- Guardias.\
\- Permisos.\
\- Asignación de repartidores.\
\- Conflictos de versiones.\
\- Estados terminales.\
\
\### RabbitMQ y Realtime — M-05\
\
\- Contratos.\
\- Publicación.\
\- Enrutamiento.\
\- Consumo.\
\- Eventos duplicados.\
\- Eventos inválidos.\
\- Recuperación del broker.\
\- Suscripciones autorizadas y no autorizadas.\
\
\### Otros dominios\
\
Cubre los requisitos relevantes de Pricing, CRM, Analytics y Notification según el riesgo y las pruebas existentes.\
\
No inventes funcionalidades o reglas inexistentes.\
\
\## 8. Técnicas formales de testing\
\
Aplica y documenta ejemplos reales de:\
\
\- Partición de equivalencias.\
\- Análisis de valores límite.\
\- Tablas de decisión.\
\- Transiciones de estados.\
\- Pruebas de caja negra.\
\- Pruebas de caja blanca.\
\- Pruebas basadas en riesgos.\
\- Pruebas derivadas de los modelos.\
\
Relaciona cada técnica con casos concretos de la tienda departamental.\
\
Los resultados esperados deben derivarse de requisitos, contratos y reglas de negocio verificables.\
\
No utilices únicamente la implementación actual como oráculo, porque podría reproducir sus propios defectos.\
\
\## 9. Catálogo formal de casos\
\
Genera:\
\
docs/mdd/pruebas/CATALOGO_CASOS_PRUEBA.md\
\
Utiliza una estructura mantenible y trazable.\
\
Cada caso debe incluir:\
\
\- ID único.\
\- Requisito.\
\- Modelo relacionado.\
\- Técnica de testing.\
\- Objetivo.\
\- Prioridad.\
\- Perfil o rol.\
\- Precondiciones.\
\- Datos de entrada.\
\- Pasos.\
\- Resultado esperado.\
\- Resultado obtenido.\
\- Estado.\
\- Automatización existente o nueva.\
\- Evidencia.\
\- Defecto relacionado, cuando corresponda.\
\
Clasifica los resultados como:\
\
\- APROBADO.\
\- FALLIDO.\
\- BLOQUEADO.\
\- NO EJECUTADO.\
\- NO APLICABLE.\
\
No declares aprobado un caso solamente porque fue diseñado.\
\
\## 10. Ejecución de pruebas\
\
Ejecuta realmente las pruebas seleccionadas.\
\
Reutiliza las suites existentes y añade únicamente casos automatizados necesarios para cubrir brechas relevantes.\
\
Utiliza preferentemente Vitest, Playwright y las herramientas actuales del proyecto.\
\
Prioriza la cobertura basada en riesgos sobre el número de pruebas.\
\
Comprueba que los nuevos casos puedan reproducirse de forma independiente.\
\
No repitas innecesariamente el gate completo de 13 pasos ni la certificación de 30 minutos si su evidencia sigue siendo aplicable.\
\
La campaña completa de simulación de perfiles mediante navegador corresponde a la fase 10.\
\
\## 11. Tratamiento de incidencias conocidas\
\
Conserva y utiliza como referencias:\
\
\- Conflicto de versión HTTP 409 de Pick & Pack.\
\- Ventana de concurrencia del tablero.\
\- Defecto de confirmación de entrega corregido en F08-B.\
\- Vulnerabilidades de producción corregidas en mantenimiento.\
\- Defecto del consumidor RabbitMQ corregido en F08-C.\
\- Restitución incompleta de existencias.\
\- Recuperación e idempotencia verificadas.\
\
Incluye los casos de regresión correspondientes dentro del catálogo.\
\
No vuelvas a investigar desde cero las incidencias resueltas.\
\
No declares resuelta la ventana de concurrencia de Pick & Pack.\
\
\## 12. Gestión de defectos nuevos\
\
Si encuentras defectos, genera un registro que incluya:\
\
\- ID.\
\- Descripción.\
\- Requisito afectado.\
\- Severidad.\
\- Prioridad.\
\- Pasos de reproducción.\
\- Resultado esperado.\
\- Resultado obtenido.\
\- Evidencia.\
\- Revisión Git.\
\- Clasificación.\
\- Recomendación.\
\
Distingue defectos preexistentes, regresiones, errores de prueba y problemas de entorno.\
\
En esta fase actúa principalmente como tester.\
\
No corrijas silenciosamente defectos funcionales ni conviertas la actividad en otra intervención de mantenimiento.\
\
Si detectas un defecto crítico, documéntalo y establece si bloquea alguna actividad posterior.\
\
\## 13. Preparación de la simulación de usuarios\
\
Prepara perfiles representativos para la fase 10:\
\
\- Visitante.\
\- Cliente recién registrado.\
\- Cliente autenticado.\
\- Cliente que intenta comprar sin disponibilidad.\
\- Cajero.\
\- Encargado de inventario.\
\- Preparador de pedidos.\
\- Repartidor asignado.\
\- Repartidor no asignado.\
\- Administrador.\
\- Usuario sin permisos.\
\
Define para cada perfil objetivos, restricciones, datos necesarios y casos relacionados.\
\
Distingue perfiles operativos de roles reales de autorización.\
\
No ejecutes todavía la campaña completa de simulación de usuarios.\
\
\## 14. Protección del almacenamiento y Docker\
\
El proyecto sufrió anteriormente una interrupción por agotamiento del espacio en C:.\
\
Antes de ejecutar pruebas pesadas:\
\
\- Comprueba el espacio libre real.\
\- Comprueba el estado de Docker.\
\- Inspecciona los recursos existentes.\
\- Reutiliza imágenes y capas compatibles.\
\- Evita reconstruir innecesariamente las doce imágenes.\
\- Monitoriza el almacenamiento durante las ejecuciones.\
\- Detén operaciones antes de agotar el disco.\
\
Utiliza entornos aislados, datos sintéticos y credenciales independientes cuando corresponda.\
\
No alteres los contenedores, volúmenes, redes o datos principales.\
\
No ejecutes limpiezas globales destructivas.\
\
Retira exclusivamente los recursos temporales creados por esta fase.\
\
\## 15. Evidencias y documentación\
\
Genera:\
\
\- docs/mdd/pruebas/PLAN_PRUEBAS.md\
\- docs/mdd/pruebas/CATALOGO_CASOS_PRUEBA.md\
\- docs/mdd/pruebas/REGISTRO_DEFECTOS.md\
\- docs/mdd/pruebas/INFORME_AGENTE_TESTER.md\
\
Guarda las evidencias reales en:\
\
docs/mdd/evidencias/f09/\
\
Incluye comandos, códigos de salida, resultados, registros del agente tester y referencias a pruebas automatizadas.\
\
Sanitiza logs y artefactos.\
\
Actualiza:\
\
\- ESTADO_PROYECTO.md.\
\- BITACORA.md.\
\- PROMPTS.md.\
\- DECISIONES.md.\
\- MATRIZ_TRAZABILIDAD.md.\
\- MATRIZ_CUMPLIMIENTO.md.\
\
Registra tanto el prompt principal como el prompt efectivamente delegado al agente tester.\
\
Mantén pendientes RNF-09, RNF-10 y la ventana de concurrencia de Pick & Pack según su estado real.\
\
\## 16. Optimización del consumo de tokens\
\
\- No repitas las fases anteriores.\
\- No vuelvas a investigar los bloqueos ya resueltos.\
\- Reutiliza las pruebas y evidencias existentes.\
\- Inspecciona únicamente archivos relevantes.\
\- No rediseñes la arquitectura.\
\- Evita documentación redundante.\
\- Utiliza un solo subagente tester si es suficiente.\
\- Guarda logs extensos en archivos.\
\- Prioriza pruebas dirigidas.\
\- Evita compilaciones completas innecesarias.\
\- No amplíes el alcance.\
\
\## 17. Criterios de aceptación\
\
La fase estará completada cuando:\
\
1\. Exista un plan formal de pruebas.\
2\. Exista un catálogo de casos trazables.\
3\. Se hayan aplicado técnicas formales de testing.\
4\. Se hayan identificado brechas de cobertura.\
5\. Las pruebas seleccionadas hayan sido realmente ejecutadas.\
6\. Los resultados estén respaldados por evidencias.\
7\. Los defectos estén correctamente clasificados.\
8\. La participación del agente tester esté documentada de forma verificable.\
9\. Los perfiles para la fase 10 estén preparados.\
10\. Los tres pilotos MDD permanezcan intactos.\
11\. La documentación y matrices estén actualizadas.\
\
La existencia de defectos no significa automáticamente que la actividad de testing haya fracasado. Deben distinguirse los resultados de la campaña de pruebas del dictamen de calidad del producto.\
\
No declares una cobertura completa sin evidencia.\
\
\## 18. Entrega\
\
Al finalizar, presenta:\
\
\- Casos de prueba inventariados.\
\- Casos reutilizados.\
\- Casos nuevos.\
\- Casos ejecutados.\
\- Casos aprobados, fallidos y bloqueados.\
\- Cobertura por requisitos.\
\- Técnicas de testing aplicadas.\
\- Actividad real del subagente tester.\
\- Defectos encontrados.\
\- Archivos creados y modificados.\
\- Estado de Git.\
\- Estado del entorno Docker.\
\- Preparación para la fase 10.\
\
Crea un commit local cuando los entregables correspondientes estén completos.\
\
No incluyas cambios ajenos, secretos ni datos sensibles.\
\
No realices push ni merge.\
\
Ejecuta exclusivamente la fase 09.\
\
No avances a la fase 10 sin autorización.
