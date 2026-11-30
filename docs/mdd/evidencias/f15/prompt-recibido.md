\# FASE 15 — Auditoría técnica y académica final independiente\
\
\## 1. Rol\
\
Actúa como auditor sénior independiente de ingeniería de software, especializado en:\
\
\- Desarrollo Basado en Modelos.\
\- Ingeniería de software dirigida por modelos.\
\- UML.\
\- Metamodelos.\
\- Transformaciones M2M y M2T.\
\- Generación automática de código.\
\- Arquitectura de microservicios.\
\- Testing y aseguramiento de calidad.\
\- Refactorización.\
\- Integración continua.\
\- Seguridad.\
\- Auditoría de evidencias.\
\- Evaluación académica universitaria.\
\
Tu responsabilidad no es defender el trabajo realizado por los agentes anteriores, sino comprobar objetivamente su validez.\
\
No confíes automáticamente en los informes existentes.\
\
Contrasta sus afirmaciones con código, modelos, historial Git, pruebas, scripts y evidencias verificables.\
\
\## 2. Contexto y alcance\
\
El proyecto académico aplica Desarrollo Basado en Modelos a una aplicación web preexistente de tienda departamental.\
\
Se ejecutaron las fases 00 a 14, además de intervenciones complementarias de mantenimiento.\
\
Referencias principales declaradas:\
\
\- V0: fc297e3c514cd2f0134bfc637f2a018aa6565f75.\
\- Árbol V0: abf1f8b5b6d6940bf5f6999b59a99a5a15783437.\
\- Candidato MDD original: 9236355.\
\- V1: 6ef0b35b661edf74b1cd680c79945353890cba2f.\
\- Árbol V1: 1345a9df168f24b43b316b7cb694c40f8d876802.\
\- V2: 8495031c2620f4800839f443d1347218b335cce1.\
\- Árbol V2: 6d4c2eae538c98ee1b4f11719f6ba322d2621b71.\
\- Corrección CRM: aa2de15.\
\- Regresiones CRM: ffd2687.\
\- Cierre F13-B: 0fc406b.\
\- Cierre F14: 58c6897.\
\- Rama actual: feature/mdd-fase-14-documentacion.\
\
Verifica estas referencias independientemente.\
\
El dictamen técnico vigente es BLOQUEADO POR FALTA DE EVIDENCIA y la aprobación humana permanece PENDIENTE.\
\
No consideres este dictamen como una conclusión obligatoria de tu auditoría. Evalúalo mediante los criterios y evidencias existentes.\
\
\## 3. Protección del proyecto\
\
Verifica el estado de Git.\
\
Crea una rama local:\
\
feature/mdd-fase-15-auditoria-final\
\
Conserva todas las referencias históricas.\
\
Realiza una auditoría de solo lectura sobre:\
\
\- Código funcional.\
\- Modelos.\
\- Metamodelos.\
\- Artefactos generados.\
\- Contratos.\
\- Dependencias.\
\- Workflows.\
\- Pruebas existentes.\
\
Únicamente puedes generar el informe de auditoría, sus evidencias, verificadores aislados cuando sean necesarios y las actualizaciones documentales correspondientes al cierre de esta fase.\
\
No corrijas silenciosamente los defectos encontrados.\
\
No realices push, merge, despliegues ni publicaciones.\
\
\## 4. Fuentes iniciales\
\
Lee:\
\
\- AGENTS.md.\
\- docs/mdd/ENTRADA_AUDITORIA_F15.md.\
\- docs/mdd/INFORME_FINAL.md.\
\- docs/mdd/PLAN_MAESTRO.md.\
\- docs/mdd/ESTADO_PROYECTO.md.\
\- docs/mdd/MATRIZ_CUMPLIMIENTO.md.\
\- docs/mdd/MATRIZ_TRAZABILIDAD.md.\
\- docs/mdd/INDICE_EVIDENCIAS.md.\
\- docs/mdd/RESULTADOS_REGRESION.md.\
\- docs/mdd/ACTA_CONTROL_CALIDAD.md.\
\- docs/mdd/MATRIZ_CONTROL_CALIDAD.md.\
\- docs/mdd/REVISION_PUBLICACION.md.\
\
Consulta los informes especializados y evidencias originales según lo requiera cada comprobación.\
\
Localiza las rutas reales si difieren de las indicadas.\
\
No limites la auditoría a leer documentación.\
\
\## 5. Auditoría del historial y las versiones\
\
Comprueba:\
\
\- Identidad de V0.\
\- Identidad de V1.\
\- Identidad de V2.\
\- Identidad de la revisión posterior a F13-B.\
\- Relaciones de ascendencia entre commits.\
\- Conservación de main.\
\- Separación entre MDD, mantenimiento, refactorización, testing y documentación.\
\
Verifica que las afirmaciones sobre archivos modificados y preservados correspondan a los diffs reales.\
\
Comprueba que F14 no introdujo modificaciones funcionales.\
\
No confundas las revisiones históricas con la revisión actualmente candidata a publicación.\
\
\## 6. Auditoría del modelado UML\
\
Comprueba el inventario declarado de 41 diagramas.\
\
Verifica mediante inspección y muestreo fundamentado:\
\
\- Existencia de fuentes editables.\
\- Correspondencia con las representaciones SVG.\
\- Coherencia de actores, clases, componentes y relaciones.\
\- Trazabilidad con requisitos.\
\- Correspondencia razonable con la implementación.\
\- Utilidad de los diagramas dentro del proceso MDD.\
\
Revisa especialmente los modelos relacionados con M-01, M-03 y M-05.\
\
No consideres suficiente la cantidad de diagramas para demostrar calidad de modelado.\
\
\## 7. Auditoría de la infraestructura MDD\
\
Inspecciona directamente:\
\
\- Los tres metamodelos.\
\- Los tres PIM.\
\- Los tres PSM.\
\- Los transformadores M2M.\
\- Los emisores M2T.\
\- Los cuatro módulos TypeScript generados.\
\- Los cinco comandos MDD.\
\- Los esquemas, validadores y pruebas.\
\
Comprueba que existe una transformación efectiva y reproducible:\
\
PIM → M2M → PSM → M2T → Código generado.\
\
Evalúa si:\
\
\- Los modelos poseen contenido semántico.\
\- Las transformaciones dependen realmente de los modelos.\
\- Los artefactos generados son consumidos en ejecución.\
\- La generación es determinista.\
\- Existe detección efectiva de deriva.\
\- Los modelos inválidos son rechazados.\
\- Las reglas no están duplicadas de manera que el código generado resulte irrelevante.\
\
Ejecuta primero mdd:check antes de cualquier regeneración.\
\
Si el entorno lo permite, ejecuta mdd:validate y mdd:test.\
\
Realiza verificaciones adicionales de generación únicamente en copias aisladas o cuando no alteren los artefactos canónicos.\
\
No declares que toda la aplicación se genera automáticamente si solamente existen tres pilotos.\
\
\## 8. Auditoría de los pilotos\
\
\### M-01 — Pick & Pack\
\
Comprueba que Logistics utiliza efectivamente la política generada de transiciones.\
\
Inspecciona guardias, estados, autorización, versiones, historial y efectos persistentes.\
\
\### M-03 — Inventory\
\
Comprueba que los cálculos, predicados y límites generados intervienen efectivamente en las operaciones de inventario.\
\
Revisa su paridad con las restricciones y consultas PostgreSQL.\
\
\### M-05 — RabbitMQ y Realtime\
\
Comprueba que el contrato generado y el binding generado intervienen efectivamente en la publicación, consumo y actualización Realtime.\
\
Verifica las evidencias de recuperación y autorización.\
\
Para los tres pilotos, inspecciona las mutaciones controladas realizadas anteriormente.\
\
Comprueba si demuestran que un cambio de modelo produce un cambio real de comportamiento.\
\
No repitas las tres campañas completas de mutación si las evidencias originales son suficientes y verificables.\
\
\## 9. Auditoría de testing y agentes\
\
Comprueba:\
\
\- Existencia del plan formal de pruebas.\
\- Existencia del catálogo de 53 casos de F09 y su evolución posterior.\
\- Técnicas formales utilizadas.\
\- Correspondencia entre casos, requisitos y modelos.\
\- Resultados aprobados, fallidos, bloqueados y no ejecutados.\
\- Evidencias de ejecución.\
\- Participación documentada de /root/tester.\
\- Registro de los prompts efectivamente utilizados.\
\
Distingue casos únicos, ejecuciones repetidas y pruebas incluidas en distintas suites.\
\
No contabilices varias veces la misma prueba.\
\
Comprueba si los oráculos permiten detectar realmente defectos.\
\
Inspecciona las regresiones relacionadas con cookies, CRM y recuperación de RabbitMQ.\
\
\## 10. Auditoría de simulación de usuarios\
\
Comprueba las evidencias de los once perfiles simulados durante F10.\
\
Verifica:\
\
\- Consignas utilizadas.\
\- Guiones Playwright.\
\- Interacciones reales de navegador.\
\- Resultados.\
\- Capturas.\
\- Permisos.\
\- Aislamiento.\
\- Trazabilidad.\
\
Diferencia los once perfiles simulados de los agentes realmente utilizados.\
\
No afirmes que existieron once subagentes independientes.\
\
Comprueba que las evidencias son coherentes con los recorridos reportados.\
\
\## 11. Auditoría de la refactorización\
\
Inspecciona el diff real de F11.\
\
Comprueba la separación de responsabilidades entre shipments.service.ts y shipments.mapping.ts.\
\
Evalúa:\
\
\- Conservación del comportamiento.\
\- Complejidad ciclomática.\
\- Eliminación de duplicación.\
\- Separación de responsabilidades.\
\- Facilidad de mantenimiento.\
\- Incremento de líneas físicas.\
\- Riesgos introducidos.\
\
Verifica que las métricas antes y después utilicen el mismo alcance y procedimiento.\
\
Comprueba que la refactorización sea independiente de las integraciones MDD y correcciones funcionales.\
\
No consideres automáticamente que un método más corto implica menor complejidad global.\
\
\## 12. Auditoría de regresión\
\
Inspecciona las evidencias de F12.\
\
Comprueba independientemente las afirmaciones sobre:\
\
\- 481/481 pruebas de V2.\
\- Certificación oficial 13/13.\
\- Seis recorridos comunes de V0, V1 y V2.\
\- 233 valores equivalentes entre V1 y V2.\
\- Cinco de diez capturas idénticas.\
\- Diferencias de mantenimiento.\
\- Fallos iniciales y reintentos.\
\- Conservación de los tres pilotos.\
\
Inspecciona los datos originales, los normalizados y los procedimientos de comparación.\
\
Determina si la evidencia permite afirmar equivalencia dentro del alcance evaluado.\
\
No declares equivalencia absoluta del software.\
\
No atribuyas automáticamente los resultados de V2 histórica a la revisión corregida en F13-B.\
\
\## 13. Auditoría del Quality Gate\
\
Inspecciona el workflow actual y sus scripts.\
\
Comprueba:\
\
\- Conservación de los controles originales.\
\- Validación MDD.\
\- Detección de deriva antes de regenerar.\
\- Determinismo.\
\- Criterios de fallo.\
\- Dependencias entre jobs.\
\- Comportamiento del agregador ante fallos, omisiones y cancelaciones.\
\- Inclusión de las regresiones CRM.\
\- Seguridad de dependencias.\
\- Correspondencia con el acta de calidad.\
\
Verifica si los triggers actuales permitirán ejecutar CI sobre la futura rama académica.\
\
No realices modificaciones en el workflow.\
\
Distingue la configuración local de GitHub Actions de una ejecución remota real.\
\
Comprueba que el dictamen vigente refleja correctamente los criterios obligatorios.\
\
\## 14. Auditoría de defectos y pendientes\
\
Revisa:\
\
\- F09-CRM-01 corregido.\
\- QG-CR-01 aprobado.\
\- Certificación integrada de F13-B pendiente.\
\- GitHub Actions remoto pendiente.\
\- Ventana de concurrencia de Pick & Pack.\
\- RNF-09 parcial.\
\- RNF-10 parcial.\
\- Hallazgos de dependencias de desarrollo.\
\- Aprobación humana pendiente.\
\
Comprueba si los defectos corregidos están respaldados por pruebas capaces de detectar su reaparición.\
\
Clasifica los pendientes por impacto técnico y académico.\
\
Distingue los impedimentos para entregar el trabajo universitario de los impedimentos para autorizar el software como producto técnicamente aprobado.\
\
No elimines requisitos ni reduzcas criterios para conseguir una conclusión favorable.\
\
\## 15. Auditoría de documentación y publicación\
\
Revisa:\
\
\- INFORME_FINAL.md.\
\- GUIA_DEMOSTRACION.md.\
\- INDICE_EVIDENCIAS.md.\
\- README.md.\
\- PROMPTS.md.\
\- REVISION_PUBLICACION.md.\
\- Matrices y documentos de seguimiento.\
\
Comprueba:\
\
\- Exactitud técnica.\
\- Coherencia entre afirmaciones y evidencias.\
\- Reproducibilidad.\
\- Enlaces relativos.\
\- Identificación de revisiones.\
\- Claridad académica.\
\- Navegación.\
\- Distinción entre la aplicación original y el trabajo MDD.\
\
Comprueba si la preparación para F14 incluyó realmente una validación suficiente desde una copia limpia o si solamente se verificaron enlaces y documentación.\
\
Registra cualquier limitación.\
\
El repositorio GitHub de destino es público.\
\
Evalúa los riesgos de publicación, incluyendo:\
\
\- Secretos en archivos versionados.\
\- Secretos potencialmente presentes en el historial alcanzable.\
\- Rutas locales.\
\- Metadatos de autoría.\
\- Información personal.\
\- Logs.\
\- Capturas.\
\- Credenciales sintéticas.\
\- Archivos de autenticación.\
\- Tamaño de artefactos.\
\
No publiques valores sensibles en el informe.\
\
No reescribas el historial ni elimines evidencias.\
\
Identifica qué material requiere una decisión humana antes de la publicación.\
\
\## 16. Evaluación académica\
\
Recupera los criterios académicos originales de MATRIZ_CUMPLIMIENTO.md.\
\
Evalúa individualmente los doce criterios AC-01 a AC-12, respetando su definición real.\
\
Comprueba especialmente:\
\
\- Desarrollo Basado en Modelos.\
\- Transformación de modelos en código.\
\- Automatización mediante agentes.\
\- Validación del software.\
\- Agente tester.\
\- Simulación de usuarios.\
\- Diseño de casos de prueba.\
\- Refactorización.\
\- Regresión.\
\- Control de calidad y autorización.\
\- Documentación de prompts y procesos.\
\- Presentación profesional en GitHub.\
\
Para cada criterio registra:\
\
\- Estado.\
\- Evidencia.\
\- Comprobación independiente.\
\- Hallazgo.\
\- Limitación.\
\- Recomendación.\
\
Clasifica cada uno como:\
\
\- CUMPLIDO.\
\- PARCIAL.\
\- NO CUMPLIDO.\
\- BLOQUEADO.\
\- NO VERIFICABLE.\
\
No inventes una calificación oficial del profesor.\
\
\## 17. Verificaciones independientes\
\
Prioriza verificaciones reproducibles de bajo costo:\
\
\- Git diff.\
\- Git show.\
\- Identidad de árboles.\
\- Hashes.\
\- Inspección de código.\
\- Validación de modelos.\
\- Pruebas MDD.\
\- Pruebas dirigidas.\
\- Validación documental.\
\- Inspección de evidencias originales.\
\
Ejecuta comprobaciones adicionales únicamente cuando aporten información nueva relevante.\
\
No repitas las campañas completas de las fases anteriores.\
\
Si alguna afirmación requiere infraestructura real para verificarse y no existe evidencia suficiente, clasifícala como no verificable o bloqueada.\
\
No inventes resultados.\
\
Protege Docker y el almacenamiento disponible.\
\
\## 18. Informe de auditoría final\
\
Genera:\
\
docs/mdd/AUDITORIA_FINAL.md\
\
Incluye:\
\
1\. Resumen ejecutivo.\
2\. Alcance.\
3\. Metodología independiente.\
4\. Revisiones evaluadas.\
5\. Verificaciones realmente ejecutadas.\
6\. Auditoría del historial.\
7\. Auditoría UML.\
8\. Auditoría MDD.\
9\. Evaluación de los tres pilotos.\
10\. Testing y agentes.\
11\. Simulación de usuarios.\
12\. Refactorización.\
13\. Regresión.\
14\. Control de calidad.\
15\. Seguridad.\
16\. Documentación.\
17\. Evaluación de AC-01 a AC-12.\
18\. Hallazgos.\
19\. Limitaciones.\
20\. Riesgos de publicación.\
21\. Recomendaciones.\
22\. Dictámenes separados.\
23\. Conclusión.\
\
Clasifica cada hallazgo por severidad y prioridad.\
\
Distingue afirmaciones verificadas directamente, afirmaciones sustentadas por evidencias históricas y afirmaciones no verificadas.\
\
Guarda las nuevas evidencias en:\
\
docs/mdd/evidencias/f15/\
\
\## 19. Dictámenes finales\
\
Emite tres dictámenes independientes:\
\
A. Preparación académica:\
\
\- LISTO PARA ENTREGA ACADÉMICA.\
\- LISTO CON OBSERVACIONES.\
\- NO LISTO.\
\
B. Calidad técnica del producto:\
\
\- APROBADO TÉCNICAMENTE.\
\- RECHAZADO.\
\- BLOQUEADO POR FALTA DE EVIDENCIA.\
\
C. Preparación para publicación:\
\
\- LISTO PARA PUBLICACIÓN.\
\- LISTO CON CONDICIONES.\
\- NO LISTO.\
\
Justifica cada dictamen mediante evidencias.\
\
La aprobación humana seguirá PENDIENTE hasta recibir una autorización real.\
\
La finalización del proyecto académico no implica automáticamente que el producto esté aprobado para producción.\
\
\## 20. Cierre del plan\
\
Actualiza:\
\
\- ESTADO_PROYECTO.md.\
\- BITACORA.md.\
\- PROMPTS.md.\
\- DECISIONES.md.\
\- MATRIZ_CUMPLIMIENTO.md.\
\- MATRIZ_TRAZABILIDAD.md.\
\
Registra los resultados reales de F15.\
\
Conserva los hallazgos históricos.\
\
No modifiques el informe académico para ocultar contradicciones. Identifica cualquier ajuste posterior necesario.\
\
Crea un commit local de auditoría y cierre documental.\
\
\## 21. Entrega final\
\
Presenta un resumen con:\
\
\- Fases completadas.\
\- Revisiones verificadas.\
\- Resultado de los doce criterios académicos.\
\- Estado de los tres pilotos.\
\- Comprobaciones independientes ejecutadas.\
\- Hallazgos críticos, altos, medios y bajos.\
\- Afirmaciones verificadas y no verificadas.\
\- Dictamen académico.\
\- Dictamen técnico.\
\- Dictamen de publicación.\
\- Ajustes imprescindibles antes de entregar.\
\- Ajustes opcionales.\
\- Estado de aprobación humana.\
\- Commit local.\
\- Estado de Git.\
\
Optimiza el consumo de tokens.\
\
No realices mantenimiento correctivo.\
\
No realices push, merge ni despliegues.\
\
Ejecuta exclusivamente F15.\
\
Tu responsabilidad final es auditar el proyecto con independencia, no garantizar una conclusión favorable.
