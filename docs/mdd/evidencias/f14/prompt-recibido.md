# FASE 14 — Documentación académica final y preparación profesional del repositorio

## 1. Contexto

Las fases 00 a 13 y las intervenciones complementarias de mantenimiento fueron realizadas.

El proyecto consiste en aplicar Desarrollo Basado en Modelos a una aplicación web existente de tienda departamental, como trabajo universitario de la Facultad de Ciencias de la Computación de la BUAP.

Referencias principales:

- V0: fc297e3c514cd2f0134bfc637f2a018aa6565f75.
- Candidato MDD original: 9236355.
- V1 funcional: 6ef0b35b661edf74b1cd680c79945353890cba2f.
- V2 funcional refactorizada: 8495031c2620f4800839f443d1347218b335cce1.
- Cierre F12: de7165d.
- Implementación CI: ee851df.
- Cierre F13: 2916b7a.
- Corrección CRM: aa2de15.
- Regresiones CRM: ffd2687.
- Cierre F13-B: 0fc406b.
- Rama actual: maintenance/mdd-fase-13b-crm.

Resultados relevantes:

- 41 diagramas UML y sus representaciones correspondientes, según el inventario de F02.
- Tres pilotos MDD integrados.
- 91 pruebas MDD aprobadas.
- 53 casos formales catalogados en F09.
- Participación real del subagente /root/tester.
- 11 perfiles de usuario simulados mediante Chromium.
- 13 capturas de F10.
- Refactorización independiente de Logistics.
- 481/481 pruebas de la revisión V2 durante F12.
- Certificación de V2: 13/13.
- 233 valores observables equivalentes entre V1 y V2.
- Quality Gate incorporado a CI.
- Defecto F09-CRM-01 corregido y QG-CR-01 aprobado.
- Dictamen técnico actualizado: BLOQUEADO POR FALTA DE EVIDENCIA.
- Aprobación humana: PENDIENTE.

Verifica todos estos datos contra los documentos y evidencias reales antes de incorporarlos al informe.

No atribuyas automáticamente los resultados de la V2 histórica a la revisión de mantenimiento F13-B.

## 2. Protección del proyecto

Verifica el estado real de Git.

Crea una rama local:

feature/mdd-fase-14-documentacion

Conserva todos los commits, ramas históricas y evidencias anteriores.

Esta fase es exclusivamente documental.

No modifiques código funcional, modelos, artefactos generados, dependencias, contratos ni lógica de negocio.

No realices push, merge, publicaciones ni despliegues.

## 3. Rol y objetivo

Actúa como ingeniero sénior de software, arquitecto MDD, redactor técnico y asesor de documentación académica universitaria.

El objetivo es consolidar los resultados reales de las fases anteriores en una entrega académica profesional y reproducible.

La documentación deberá permitir que el profesor comprenda:

- Qué problema resuelve la aplicación.
- Cómo era el software originalmente.
- Cómo se aplicó Desarrollo Basado en Modelos.
- Cómo se transformaron los modelos en código ejecutable.
- Cómo participaron los agentes de IA.
- Cómo se diseñaron y ejecutaron las pruebas.
- Cómo se simularon usuarios.
- Cómo se refactorizó el software.
- Cómo se comprobó la equivalencia funcional.
- Cómo se estableció el control de calidad.
- Qué resultados, defectos y limitaciones permanecen.

No presentes el desarrollo completo de la tienda como si hubiera comenzado durante este proyecto académico.

Distingue la aplicación preexistente de las aportaciones realizadas en MDD.

## 4. Recuperación de fuentes

Lee AGENTS.md y los documentos relevantes de docs/mdd/.

Prioriza:

- PLAN_MAESTRO.md.
- ESTADO_PROYECTO.md.
- BITACORA.md.
- PROMPTS.md.
- DECISIONES.md.
- MATRIZ_TRAZABILIDAD.md.
- MATRIZ_CUMPLIMIENTO.md.
- MODELADO_UML.md.
- ARQUITECTURA_MDD.md.
- VALIDACION_V1.md.
- RESULTADOS_REGRESION.md.
- ACTA_CONTROL_CALIDAD.md.
- QUALITY_GATE.md.
- Informes de los tres pilotos.
- Informes de testing y simulación.
- INFORME_REFACTORIZACION.md.
- Evidencias de F13-B.

Localiza los nombres y rutas reales cuando difieran de los indicados.

Utiliza las instrucciones originales del proyecto y del profesor que hayan quedado registradas.

No inventes indicaciones académicas, citas bibliográficas ni requisitos inexistentes.

## 5. Informe académico final

Genera:

docs/mdd/INFORME_FINAL.md

Utiliza español académico, claro, técnico y natural.

Estructura:

1. Portada con campos editables para los datos académicos no disponibles.
2. Resumen.
3. Introducción.
4. Planteamiento del problema.
5. Justificación.
6. Objetivo general y objetivos específicos.
7. Alcance.
8. Marco conceptual de MDD.
9. Descripción de la aplicación original.
10. Arquitectura tecnológica.
11. Requisitos funcionales y no funcionales.
12. Modelado UML.
13. Metamodelos, PIM y PSM.
14. Transformaciones M2M y M2T.
15. Generación automática de código.
16. Integración de los tres pilotos MDD.
17. Participación de agentes de inteligencia artificial.
18. Diseño y ejecución de pruebas.
19. Simulación de usuarios.
20. Refactorización.
21. Comparación V0/V1/V2.
22. Correcciones independientes de mantenimiento.
23. Control de calidad e integración continua.
24. Resultados cuantitativos.
25. Defectos y riesgos residuales.
26. Limitaciones.
27. Cumplimiento de los objetivos académicos.
28. Conclusiones.
29. Trabajo futuro.
30. Referencias y anexos.

Evita repetir íntegramente informes existentes. Sintetiza y utiliza enlaces relativos hacia las evidencias detalladas.

No inventes nombres del alumno, profesor, matrícula, integrantes, fechas de entrega o firmas que no estén disponibles.

## 6. Explicación de la contribución MDD

Explica claramente el flujo real:

Requisitos → Modelos PIM → Transformación M2M → Modelos PSM → Transformación M2T → Código TypeScript generado → Integración en microservicios → Ejecución y pruebas.

Documenta:

- Los tres metamodelos.
- Los modelos editables.
- Las reglas de transformación.
- Los cuatro módulos TypeScript generados.
- Los cinco comandos MDD.
- Determinismo.
- Detección de deriva.
- Trazabilidad.
- Integración efectiva en tiempo de ejecución.

Explica individualmente:

- M-01: Pick & Pack.
- M-03: Inventory.
- M-05: Inventory, RabbitMQ y Realtime.

Utiliza fragmentos reales y representativos de modelos y código.

Incluye referencias a las mutaciones controladas que demostraron que modificar un modelo produce cambios efectivos en el comportamiento.

No reduzcas MDD a la elaboración de diagramas UML.

No afirmes que toda la aplicación se genera automáticamente.

## 7. Diagramas y recursos visuales

Recupera los diagramas y capturas existentes.

Selecciona los más representativos para explicar:

- Arquitectura general.
- Casos de uso.
- Flujo de transformación MDD.
- Pick & Pack.
- Inventory.
- RabbitMQ y Realtime.
- Refactorización.
- Quality Gate.

Utiliza los archivos existentes siempre que sea posible.

No vuelvas a generar todos los diagramas.

Comprueba que los enlaces relativos y las imágenes funcionen correctamente en GitHub.

No inventes capturas de la aplicación.

## 8. Documentación de los agentes y prompts

Consolida un índice de los prompts efectivamente utilizados durante las fases 00 a 14.

Diferencia:

- Agente principal.
- Subagentes reales.
- Roles desempeñados secuencialmente.
- Perfiles simulados.
- Scripts automatizados.
- Decisiones humanas.
- Correcciones autorizadas.

Documenta especialmente la participación de /root/tester en F09 y las once consignas utilizadas durante F10.

Conserva las referencias a los prompts originales y a los resultados.

No inventes modelos, identificadores, tiempos, herramientas ni actividades.

Si algún prompt necesita sanitización para eliminar secretos o información privada, conserva explícitamente la constancia de dicha sanitización.

## 9. Comparación de versiones

Genera una tabla consolidada que distinga:

- V0 original.
- Candidato MDD anterior al mantenimiento.
- V1 validada.
- V2 refactorizada.
- Revisión de mantenimiento posterior a F13-B.

Incluye SHA, árbol Git, aportaciones, resultados y diferencias.

Explica las correcciones independientes:

- Seguridad de dependencias.
- Acuse de entrega.
- Recuperación del consumidor RabbitMQ.
- Oráculo de cookies.
- Validación de Idempotency-Key en CRM.

No confundas correcciones funcionales con refactorización.

Conserva la referencia histórica de V2.

No declares equivalencia absoluta de toda la plataforma.

## 10. Resultados y control de calidad

Consolida los resultados reales de las pruebas y sus revisiones correspondientes.

Incluye:

- Pruebas originales.
- Pruebas MDD.
- Pruebas de caracterización.
- Casos formales.
- Pruebas Playwright.
- Perfiles simulados.
- Pruebas de contratos.
- Pruebas de integración.
- Mediciones de mantenibilidad.
- Comparación diferencial.
- Seguridad de producción.
- Quality Gate.

No sumes pruebas repetidas como si fueran casos únicos.

No presentes resultados históricos como nuevas ejecuciones.

Conserva los fallos, reintentos y bloqueos relevantes.

Registra explícitamente que:

- F09-CRM-01 fue corregido.
- QG-CR-01 está aprobado.
- La certificación integrada completa del mantenimiento sigue pendiente.
- GitHub Actions remoto sigue pendiente.
- RNF-09 y RNF-10 siguen parciales.
- La ventana de concurrencia de Pick & Pack sigue abierta.
- Los hallazgos de desarrollo continúan en seguimiento.
- El dictamen consolidado es BLOQUEADO POR FALTA DE EVIDENCIA.
- La aprobación humana sigue PENDIENTE.

No cambies estados para mejorar artificialmente la presentación académica.

## 11. Guía de demostración

Genera:

docs/mdd/GUIA_DEMOSTRACION.md

Prepara una demostración académica de aproximadamente 15 a 20 minutos, adaptable al tiempo que autorice el profesor.

Incluye:

- Orden de presentación.
- Tiempo sugerido por sección.
- Explicación de la aplicación.
- Arquitectura general.
- Modelos y transformaciones.
- Demostración de los tres pilotos.
- Comandos MDD.
- Código generado.
- Pruebas y agentes.
- Simulación de usuarios.
- Comparación de versiones.
- Refactorización.
- Quality Gate.
- Conclusiones.
- Preguntas probables del profesor y respuestas fundamentadas.

Incluye dos modalidades:

A. Demostración en vivo con la aplicación funcionando.

B. Demostración mediante evidencias existentes cuando Docker, internet o la infraestructura no estén disponibles.

No ejecutes ahora la demostración completa.

No prepares nuevas compilaciones innecesarias.

## 12. Índice de evidencias

Genera:

docs/mdd/INDICE_EVIDENCIAS.md

Organiza las evidencias por:

- Fase.
- Requisito académico.
- Requisito funcional o no funcional.
- Modelo.
- Prueba.
- Revisión Git.
- Resultado.
- Ruta.
- Procedimiento de reproducción.

Incluye las fases complementarias F08-B, F08-C y F13-B.

Destaca las evidencias más útiles para la evaluación del profesor.

Comprueba que las rutas realmente existan.

Utiliza enlaces relativos y portables.

No copies innecesariamente capturas, logs ni reportes.

## 13. Preparación profesional de GitHub

Revisa el README.md existente.

Preserva la documentación útil de la tienda departamental.

Añade o mejora una sección específica dedicada al proyecto académico MDD.

Incluye:

- Descripción del proyecto.
- Arquitectura.
- Tecnologías reales.
- Características principales.
- Aplicación de MDD.
- Tres pilotos.
- Comandos de generación y validación.
- Instrucciones reproducibles de instalación y ejecución.
- Pruebas.
- Quality Gate.
- Documentación académica.
- Evidencias.
- Limitaciones conocidas.
- Estado técnico actual.

Comprueba la correspondencia entre los comandos documentados y los scripts reales.

Conserva las licencias existentes.

No inventes licencias ni autorizaciones sobre componentes de terceros.

No incluyas insignias que indiquen que GitHub Actions aprobó remotamente si todavía no ocurrió.

No utilices rutas absolutas de Windows o macOS como instrucciones universales.

No realices push.

## 14. Revisión de privacidad y publicación

Inspecciona los archivos destinados a publicarse.

Comprueba que no incluyan:

- Credenciales.
- Tokens.
- Cookies.
- Archivos .env privados.
- Claves de servicios.
- Datos personales.
- Información de clientes reales.
- Reportes de autenticación sin sanitizar.
- Rutas privadas innecesarias.
- Archivos temporales.
- Artefactos de tamaño excesivo.

No elimines evidencias legítimas únicamente por contener resultados desfavorables.

Documenta cualquier riesgo de publicación encontrado.

No reescribas el historial Git ni elimines ramas históricas.

Si detectas secretos en el historial, informa del problema y recomienda su tratamiento antes de publicar.

## 15. Validación documental

Comprueba:

- Existencia de enlaces y rutas.
- Consistencia entre informes.
- Exactitud de SHA y árboles Git.
- Correspondencia entre afirmaciones y evidencias.
- Consistencia de resultados cuantitativos.
- Trazabilidad.
- Estado de los tres pilotos.
- Estado real de los criterios de calidad.
- Conservación del código funcional.
- Ausencia de cambios ajenos.

Utiliza herramientas ligeras para verificar enlaces Markdown y consistencia documental cuando estén disponibles.

No repitas campañas de pruebas ni builds completos.

Si necesitas comprobar la identidad del código, utiliza comparaciones Git y hashes.

## 16. Actualización de documentación y preparación para F15

Actualiza:

- ESTADO_PROYECTO.md.
- BITACORA.md.
- PROMPTS.md.
- DECISIONES.md.
- MATRIZ_TRAZABILIDAD.md.
- MATRIZ_CUMPLIMIENTO.md.

Registra el prompt efectivamente utilizado.

Prepara un punto de entrada documental para el auditor independiente de F15.

Indica las revisiones que debe comprobar, evidencias principales, riesgos, criterios pendientes y posibles contradicciones que requieran revisión.

No realices todavía la auditoría independiente.

No te otorgues una aprobación definitiva.

## 17. Optimización del consumo de tokens y almacenamiento

- No repitas las fases anteriores.
- No vuelvas a ejecutar las 481 pruebas.
- No reconstruyas las doce imágenes Docker.
- No generes evidencia duplicada.
- Reutiliza los informes existentes.
- Evita documentos redundantes.
- No utilices subagentes innecesariamente.
- No realices mantenimiento funcional.
- Prioriza verificaciones documentales.
- Mantén el informe principal comprensible y utiliza anexos para detalles extensos.

## 18. Criterios de aceptación

La fase estará completada cuando:

1. Exista un informe académico final fundamentado.
2. Exista una guía de demostración.
3. Exista un índice verificable de evidencias.
4. El README presente profesionalmente el proyecto.
5. Los tres pilotos MDD estén claramente explicados.
6. Los prompts y agentes estén documentados.
7. La comparación de versiones sea correcta.
8. Las limitaciones y pendientes permanezcan visibles.
9. No existan afirmaciones de aprobación sin evidencia.
10. El código funcional permanezca intacto.
11. La documentación esté preparada para la auditoría independiente.

## 19. Entrega

Presenta:

- Documentos creados y actualizados.
- Estructura del informe final.
- Evidencias indexadas.
- Diagramas y capturas seleccionados.
- Cambios en README.
- Resultado de la validación de enlaces.
- Estado de privacidad y publicación.
- Identidad del código funcional.
- Dictamen técnico vigente.
- Pendientes para la auditoría final.
- Commit local y estado de Git.

Crea un commit local de cierre.

No realices push, merge ni despliegues.

Ejecuta exclusivamente la fase 14.

No avances a la fase 15 sin autorización.
