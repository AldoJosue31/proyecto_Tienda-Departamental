## P-MDD-08 · Validación integral de V1

Encargo recibido el 28 de noviembre de 2026. Se conserva el texto de la solicitud.

````text
\\# FASE 08 — Validación integral de la versión V1 basada en modelos\\\
\\\
\\## 1. Contexto\\\
\\\
Las fases 00 a 07 ya fueron realizadas.\\\
\\\
Los tres pilotos MDD están integrados en los microservicios reales:\\\
\\\
\\- M-01: Pick & Pack de Logistics, RF-14.\\\
\\- M-03: Inventory, RF-10.\\\
\\- M-05: Inventory → RabbitMQ → Realtime, RF-13.\\\
\\\
La fase 07 terminó en el commit local \\\`5c65a41\\\`, rama \\\`feature/mdd-fase-07-rabbitmq-realtime\\\`, con árbol limpio.\\\
\\\
Los últimos resultados reportados incluyen:\\\
\\\
\\- 91/91 pruebas MDD.\\\
\\- 9/9 pruebas de contratos.\\\
\\- 13/13 pruebas de Inventory.\\\
\\- 16/16 pruebas de Realtime.\\\
\\- 17/17 casos dirigidos de M-01.\\\
\\- Compatibilidad entre versiones del productor y consumidor.\\\
\\- Recuperación real del broker RabbitMQ.\\\
\\- Propagación efectiva mediante Socket.IO.\\\
\\- Mutaciones controladas comprobadas en los tres pilotos.\\\
\\\
Lee:\\\
\\\
\\- AGENTS.md.\\\
\\- AUDITORIA_TECNICA.md.\\\
\\- docs/mdd/ESTADO_PROYECTO.md.\\\
\\- docs/mdd/PLAN_MAESTRO.md.\\\
\\- docs/mdd/ARQUITECTURA_MDD.md.\\\
\\- docs/mdd/INFRAESTRUCTURA_MDD.md.\\\
\\- docs/mdd/MATRIZ_TRAZABILIDAD.md.\\\
\\- docs/mdd/MATRIZ_CUMPLIMIENTO.md.\\\
\\- Los informes de los tres pilotos.\\\
\\- Las evidencias relevantes de V0 y de las fases 04 a 07.\\\
\\\
No repitas el análisis arquitectónico ni el modelado UML.\\\
\\\
\\## 2. Protección del proyecto\\\
\\\
Verifica el estado real de Git.\\\
\\\
Crea una rama local \\\`feature/mdd-fase-08-validacion-v1\\\`, o equivalente no conflictivo, que conserve todos los entregables anteriores.\\\
\\\
Registra el SHA completo y árbol Git de la revisión candidata V1 antes de comenzar las verificaciones.\\\
\\\
Conserva la referencia original V0 registrada durante la fase 00.\\\
\\\
No sobrescribas modificaciones ajenas.\\\
\\\
No realices push ni merge a main.\\\
\\\
\\## 3. Rol y objetivo\\\
\\\
Actúa como ingeniero sénior de aseguramiento de calidad, integración continua, testing, DevOps y Desarrollo Basado en Modelos.\\\
\\\
Realiza una validación integral de la aplicación V1, comprobando que los tres pilotos MDD funcionan correctamente junto con el resto de la plataforma.\\\
\\\
El objetivo es identificar regresiones, verificar la reproducibilidad y establecer una versión V1 técnicamente validada que pueda utilizarse como referencia durante las fases posteriores.\\\
\\\
\\## 4. Verificación integral de MDD\\\
\\\
Ejecuta:\\\
\\\
\\- npm run mdd:validate\\\
\\- npm run mdd:transform\\\
\\- npm run mdd:generate\\\
\\- npm run mdd:check\\\
\\- npm run mdd:test\\\
\\\
Comprueba:\\\
\\\
\\- Validez de los tres PIM.\\\
\\- Validez de los tres PSM.\\\
\\- Transformaciones M2M reproducibles.\\\
\\- Transformaciones M2T reproducibles.\\\
\\- Generación de los cuatro módulos TypeScript.\\\
\\- Determinismo.\\\
\\- Detección de deriva.\\\
\\- Conservación de identificadores.\\\
\\- Trazabilidad.\\\
\\- Ausencia de modificaciones manuales en código generado.\\\
\\\
Verifica mediante inspección dirigida y pruebas que los módulos generados participan efectivamente en el funcionamiento de los microservicios.\\\
\\\
Comprueba que no existan implementaciones manuales paralelas que vuelvan irrelevantes los modelos.\\\
\\\
Reutiliza las evidencias válidas de las mutaciones ejecutadas en las fases 05, 06 y 07.\\\
\\\
No repitas demostraciones completas si sus artefactos y consumidores permanecen idénticos y su evidencia es verificable.\\\
\\\
\\## 5. Validación completa de la plataforma\\\
\\\
A diferencia de las fases anteriores, esta fase requiere ejecutar las suites completas disponibles de la aplicación.\\\
\\\
Verifica:\\\
\\\
\\### Aplicación web\\\
\\\
\\- Pruebas unitarias.\\\
\\- Pruebas de componentes.\\\
\\- Pruebas de integración.\\\
\\- Lint.\\\
\\- Typecheck.\\\
\\- Build mediante la configuración oficial del proyecto.\\\
\\\
\\### Microservicios\\\
\\\
Ejecuta las suites existentes de los diez microservicios:\\\
\\\
\\- Auth.\\\
\\- Catalog.\\\
\\- Inventory.\\\
\\- Pricing.\\\
\\- Orders.\\\
\\- Realtime.\\\
\\- Analytics.\\\
\\- Logistics.\\\
\\- CRM.\\\
\\- Notification.\\\
\\\
Ejecuta lint, typecheck y compilación independiente según las capacidades de cada paquete.\\\
\\\
\\### Infraestructura\\\
\\\
Verifica:\\\
\\\
\\- Docker Compose.\\\
\\- PostgreSQL.\\\
\\- Redis.\\\
\\- RabbitMQ.\\\
\\- Kong API Gateway.\\\
\\- Socket.IO.\\\
\\- Mailpit.\\\
\\- Healthchecks.\\\
\\- Comunicación entre microservicios.\\\
\\\
Reutiliza los scripts oficiales, incluyendo scripts/setup-integration.mjs y scripts/certify-release.mjs cuando corresponda.\\\
\\\
No sustituyas las herramientas originales por verificaciones simplificadas que debiliten la cobertura.\\\
\\\
\\## 6. Entorno Docker aislado\\\
\\\
Utiliza un entorno independiente del proyecto principal.\\\
\\\
Reutiliza las estrategias comprobadas durante las fases 05, 06 y 07.\\\
\\\
Emplea nombres, puertos, redes, volúmenes, credenciales y datos sintéticos independientes.\\\
\\\
Antes de comenzar, registra el estado real de los recursos principales.\\\
\\\
La referencia histórica de la fase 07 es:\\\
\\\
\\- 24 contenedores.\\\
\\- 11 volúmenes.\\\
\\- 22 redes.\\\
\\\
No asumas que estas cifras permanecen vigentes sin comprobarlas.\\\
\\\
No ejecutes operaciones destructivas contra los recursos principales.\\\
\\\
No utilices comandos globales de limpieza de Docker.\\\
\\\
Al finalizar, elimina exclusivamente los recursos temporales correspondientes a esta fase y verifica la conservación de los recursos principales.\\\
\\\
\\## 7. Pruebas de integración y E2E\\\
\\\
Ejecuta las suites Playwright existentes y las verificaciones de integración oficiales.\\\
\\\
Incluye los recorridos disponibles relacionados con:\\\
\\\
\\- Registro y autenticación.\\\
\\- Verificación mediante correo.\\\
\\- Catálogo.\\\
\\- Carrito.\\\
\\- Compra en línea.\\\
\\- Venta física.\\\
\\- Inventario.\\\
\\- Reservas.\\\
\\- Pick & Pack.\\\
\\- Despacho.\\\
\\- Reparto.\\\
\\- Eventos Realtime.\\\
\\- Autorización y permisos.\\\
\\\
Comprueba especialmente la integración a través de Kong y de la interfaz visual, ya que ambos quedaron fuera de la ejecución específica de la fase 07.\\\
\\\
Verifica que los cambios de stock generados por una operación real se propaguen correctamente hasta los consumidores y las interfaces correspondientes.\\\
\\\
Utiliza las configuraciones, fixtures y pruebas existentes.\\\
\\\
No conviertas esta fase en una nueva campaña exhaustiva de diseño de casos de prueba. Esa actividad corresponde a las fases 09 y 10.\\\
\\\
\\## 8. Verificación de los tres pilotos en conjunto\\\
\\\
Comprueba que:\\\
\\\
\\### M-01\\\
\\\
\\- Logistics utiliza la política generada.\\\
\\- Las transiciones permitidas y prohibidas permanecen correctas.\\\
\\- Se conservan los controles de concurrencia, autorización, historial y eventos.\\\
\\\
\\### M-03\\\
\\\
\\- Inventory utiliza los cálculos, predicados y límites generados.\\\
\\- Se conservan las restricciones SQL.\\\
\\- La equivalencia entre TypeScript y PostgreSQL permanece válida.\\\
\\- Las operaciones atómicas no fueron debilitadas.\\\
\\\
\\### M-05\\\
\\\
\\- Inventory utiliza el contrato generado.\\\
\\- Realtime utiliza el binding generado.\\\
\\- La publicación mediante outbox continúa funcionando.\\\
\\- RabbitMQ conserva su topología canónica.\\\
\\- Los consumidores autorizados reciben los eventos.\\\
\\- Se conservan los mecanismos de recuperación y rechazo.\\\
\\- Los servicios compilan independientemente.\\\
\\\
Verifica la coexistencia de los tres pilotos dentro del mismo entorno de integración.\\\
\\\
\\## 9. Comparación de V0 y V1\\\
\\\
Recupera las evidencias registradas durante la fase 01.\\\
\\\
Compara las verificaciones actuales de V1 con las verificaciones originales de V0.\\\
\\\
La auditoría inicial registró históricamente 364 pruebas aprobadas. No utilices esa cifra como sustituto de las ejecuciones reales registradas durante la fase 01.\\\
\\\
Distingue:\\\
\\\
\\- Pruebas originales comparables.\\\
\\- Pruebas nuevas de caracterización.\\\
\\- Pruebas exclusivas de MDD.\\\
\\- Pruebas modificadas por correcciones justificadas de fixtures.\\\
\\- Pruebas no aplicables a V0.\\\
\\- Pruebas no ejecutadas.\\\
\\- Pruebas bloqueadas.\\\
\\\
No interpretes un aumento en la cantidad de pruebas como evidencia automática de equivalencia.\\\
\\\
Cuando una comparación obligatoria no pueda realizarse mediante las evidencias existentes, ejecuta los casos pertinentes sobre una copia aislada de V0.\\\
\\\
Conserva intacto el código funcional original.\\\
\\\
\\## 10. Tratamiento del HTTP 409 histórico\\\
\\\
Reutiliza el diagnóstico definitivo de la fase 05.\\\
\\\
La prueba histórica utilizó una versión obsoleta del envío mientras terminaba la asignación del repartidor.\\\
\\\
Logistics rechazó correctamente la solicitud con SHIPMENT_VERSION_CONFLICT.\\\
\\\
La prueba fue sincronizada y el subconjunto histórico pasó 4/4 en V0.\\\
\\\
No vuelvas a investigar desde cero esta incidencia.\\\
\\\
Comprueba que el fixture corregido siga funcionando en V1 y que el control de versión continúe rechazando solicitudes obsoletas correctamente.\\\
\\\
Conserva las evidencias originales y las evidencias corregidas.\\\
\\\
La ventana de concurrencia del tablero sigue siendo un pendiente independiente. No la declares resuelta ni cambies silenciosamente su comportamiento.\\\
\\\
\\## 11. Tratamiento de la diferencia observada en RabbitMQ\\\
\\\
La fase 07 registró tres intentos de publicación en la línea base y dos en el candidato durante el reinicio del broker.\\\
\\\
Al repetir el mismo oráculo con un intervalo de publicación de 15 segundos para ambas versiones, las dos confirmaron al segundo intento y el diferencial normalizado quedó vacío.\\\
\\\
Reutiliza estas evidencias.\\\
\\\
Distingue las diferencias temporales propias del procesamiento asíncrono de las regresiones funcionales reales.\\\
\\\
No elimines ni ocultes los resultados originales.\\\
\\\
Comprueba que las políticas canónicas de reintentos, confirmaciones, recuperación y entrega permanezcan intactas.\\\
\\\
No modifiques permanentemente la configuración del broker o los intervalos de publicación para conseguir resultados favorables.\\\
\\\
\\## 12. Verificación de la interfaz visual\\\
\\\
Comprueba que las intervenciones MDD no hayan alterado:\\\
\\\
\\- Apariencia visual.\\\
\\- Navegación.\\\
\\- Formularios.\\\
\\- Panel administrativo.\\\
\\- Operaciones de caja.\\\
\\- Tablero de inventario.\\\
\\- Pick & Pack.\\\
\\- Seguimiento de pedidos.\\\
\\- Actualizaciones Realtime.\\\
\\\
Utiliza las pruebas E2E existentes y capturas comparables cuando corresponda.\\\
\\\
No realices rediseños ni cambios estéticos.\\\
\\\
Diferencia las comprobaciones realmente ejecutadas de aquellas únicamente respaldadas por la ausencia de cambios en archivos visuales.\\\
\\\
La comparación visual y funcional completa de las tres versiones se consolidará durante la fase 12.\\\
\\\
\\## 13. Evaluación de RNF-09\\\
\\\
Recupera los objetivos cuantitativos propuestos durante la fase 03.\\\
\\\
Determina cuáles pueden medirse de manera reproducible con las herramientas existentes.\\\
\\\
Cuando sea viable, registra mediciones reales relacionadas con los objetivos definidos, indicando:\\\
\\\
\\- Hardware.\\\
\\- Configuración.\\\
\\- Datos.\\\
\\- Carga.\\\
\\- Condiciones.\\\
\\- Número de ejecuciones.\\\
\\- Resultados.\\\
\\- Limitaciones.\\\
\\\
Distingue los objetivos propuestos de los objetivos formalmente aprobados.\\\
\\\
No inventes métricas.\\\
\\\
No declares RNF-09 completamente satisfecho si requiere aprobación humana pendiente.\\\
\\\
Evita introducir herramientas complejas de benchmarking innecesarias.\\\
\\\
\\## 14. Tratamiento de fallos\\\
\\\
Clasifica cualquier fallo identificado como:\\\
\\\
\\- Regresión introducida por MDD.\\\
\\- Defecto preexistente.\\\
\\- Error de fixture.\\\
\\- Problema de entorno.\\\
\\- Prueba inestable.\\\
\\- Bloqueo externo.\\\
\\- Diferencia esperada y justificada.\\\
\\\
Investiga las causas.\\\
\\\
Corrige exclusivamente los problemas relacionados con la integración MDD que impidan validar V1.\\\
\\\
No amplíes el alcance hacia nuevas funcionalidades o refactorizaciones.\\\
\\\
No alteres expectativas legítimas de las pruebas.\\\
\\\
No debilites restricciones, validaciones o controles de seguridad.\\\
\\\
Si modificas código o configuración durante la validación, registra la intervención y repite las verificaciones afectadas sobre la revisión resultante.\\\
\\\
Si una verificación obligatoria permanece bloqueada, no declares V1 completamente validada.\\\
\\\
\\## 15. Evidencias\\\
\\\
Guarda las evidencias sanitizadas en:\\\
\\\
\\\`docs/mdd/evidencias/v1/\\\`\\\
\\\
Registra:\\\
\\\
\\- SHA completo.\\\
\\- Árbol Git.\\\
\\- Revisión evaluada.\\\
\\- Comandos ejecutados.\\\
\\- Códigos de salida.\\\
\\- Sistema operativo.\\\
\\- Versiones relevantes.\\\
\\- Condiciones de ejecución.\\\
\\- Cantidad de pruebas.\\\
\\- Resultados.\\\
\\- Logs.\\\
\\- Comparaciones.\\\
\\- Incidencias.\\\
\\- Capturas reales cuando corresponda.\\\
\\- Comprobaciones de aislamiento Docker.\\\
\\\
No incluyas credenciales, tokens, cookies, datos personales ni información sensible.\\\
\\\
Vincula cada evidencia con la revisión exacta realmente ejecutada.\\\
\\\
Si posteriormente se crea un commit exclusivamente documental, distingue ese commit de la revisión funcional validada y comprueba que sus archivos ejecutables permanezcan idénticos.\\\
\\\
\\## 16. Informe de validación V1\\\
\\\
Genera:\\\
\\\
\\\`docs/mdd/VALIDACION_V1.md\\\`\\\
\\\
Incluye:\\\
\\\
1\\. Resumen ejecutivo.\\\
2\\. Identificación de V0 y V1.\\\
3\\. Alcance.\\\
4\\. Entorno.\\\
5\\. Verificación MDD.\\\
6\\. Resultados de la aplicación web.\\\
7\\. Resultados de los diez microservicios.\\\
8\\. Resultados de infraestructura.\\\
9\\. Resultados de integración.\\\
10\\. Resultados Playwright.\\\
11\\. Comparación con V0.\\\
12\\. Verificación de los tres pilotos.\\\
13\\. Evaluación de RNF-09.\\\
14\\. Regresiones.\\\
15\\. Incidencias preexistentes.\\\
16\\. Bloqueos.\\\
17\\. Limitaciones.\\\
18\\. Dictamen técnico.\\\
19\\. Preparación para la fase 09.\\\
\\\
Genera una matriz comparativa con:\\\
\\\
\\- Suite o verificación.\\\
\\- Resultado V0.\\\
\\- Resultado V1.\\\
\\- Comparabilidad.\\\
\\- Diferencias.\\\
\\- Evidencia.\\\
\\- Estado.\\\
\\\
Actualiza:\\\
\\\
\\- ESTADO_PROYECTO.md.\\\
\\- BITACORA.md.\\\
\\- PROMPTS.md.\\\
\\- DECISIONES.md.\\\
\\- MATRIZ_TRAZABILIDAD.md.\\\
\\- MATRIZ_CUMPLIMIENTO.md.\\\
\\\
Registra el prompt realmente utilizado.\\\
\\\
\\## 17. Dictamen de validación\\\
\\\
Emite uno de los siguientes resultados:\\\
\\\
\\- V1 VALIDADA.\\\
\\- V1 RECHAZADA POR REGRESIONES.\\\
\\- V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.\\\
\\\
Justifica el dictamen utilizando evidencias reales.\\\
\\\
No confundas la validación técnica de V1 con la aprobación humana definitiva del proyecto.\\\
\\\
No declares completamente satisfecho RNF-10, porque la comparación formal V0/V1/V2 requiere la refactorización y regresión de las fases 11 y 12.\\\
\\\
\\## 18. Optimización del consumo de tokens\\\
\\\
\\- No repitas la auditoría inicial.\\\
\\- No rediseñes la infraestructura MDD.\\\
\\- No vuelvas a analizar los 41 diagramas completos.\\\
\\- Reutiliza evidencias verificables.\\\
\\- Ejecuta las suites mediante scripts.\\\
\\- Guarda logs extensos en archivos.\\\
\\- Lee únicamente los fragmentos relevantes cuando existan errores.\\\
\\- Evita repetir ejecuciones exitosas sin justificación.\\\
\\- Puedes utilizar hasta dos subagentes simultáneamente si aportan valor real para distribuir verificaciones independientes.\\\
\\- Evita que los subagentes interfieran sobre los mismos recursos Docker.\\\
\\- Documenta los subagentes realmente utilizados.\\\
\\- No amplíes el alcance.\\\
\\\
\\## 19. Criterios de aceptación\\\
\\\
La fase se considerará completada cuando:\\\
\\\
1\\. Los cinco comandos MDD funcionen.\\\
2\\. Los modelos y artefactos estén actualizados.\\\
3\\. Los tres pilotos estén efectivamente integrados.\\\
4\\. Las pruebas web obligatorias estén aprobadas.\\\
5\\. Las pruebas obligatorias de los diez microservicios estén aprobadas.\\\
6\\. Lint, typecheck y builds requeridos estén aprobados.\\\
7\\. La certificación de integración esté aprobada.\\\
8\\. Las suites E2E obligatorias estén aprobadas.\\\
9\\. No existan regresiones comprobadas respecto a V0.\\\
10\\. Las diferencias estén justificadas.\\\
11\\. La interfaz y los contratos permanezcan conservados.\\\
12\\. El entorno principal permanezca intacto.\\\
13\\. V1 esté identificada mediante Git.\\\
14\\. Las evidencias y matrices estén actualizadas.\\\
\\\
No declares satisfechos criterios que no hayan sido comprobados.\\\
\\\
\\## 20. Entrega\\\
\\\
Al finalizar, presenta:\\\
\\\
\\- Dictamen técnico de V1.\\\
\\- SHA completo y árbol Git de la revisión validada.\\\
\\- Pruebas ejecutadas y aprobadas por categoría.\\\
\\- Resultados comparativos V0/V1.\\\
\\- Estado de los tres pilotos.\\\
\\- Resultados de compilación.\\\
\\- Resultados de integración.\\\
\\- Resultados Playwright.\\\
\\- Estado de la interfaz.\\\
\\- Incidencias.\\\
\\- Bloqueos.\\\
\\- Estado de Docker.\\\
\\- Estado de Git.\\\
\\- Preparación para la fase 09.\\\
\\\
Crea un commit local cuando los criterios estén satisfechos y los cambios puedan identificarse con certeza.\\\
\\\
No incluyas modificaciones ajenas ni secretos.\\\
\\\
No realices push ni merge.\\\
\\\
Ejecuta exclusivamente la fase 08.\\\
\\\
No avances a la fase 09 sin autorización.
````

