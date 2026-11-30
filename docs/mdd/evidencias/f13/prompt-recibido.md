\# FASE 13 — Quality Gate, control de calidad e integración continua\
\
\## 1. Contexto\
\
Las fases 00 a 12 ya fueron completadas.\
\
La fase 12 emitió el dictamen V2 VALIDADA EN EL ALCANCE DE REGRESIÓN.\
\
Resultados:\
\
\- 481/481 pruebas automatizadas de V2.\
\- 13/13 pasos de certificación oficial.\
\- 6/6 recorridos comunes aprobados en V0, V1 y V2.\
\- 233/233 valores observables equivalentes entre V1 y V2.\
\- Cinco de diez capturas V1/V2 idénticas píxel por píxel.\
\- Ninguna regresión confirmada atribuible a F11.\
\- Tres pilotos MDD conservados.\
\- Latencia p95 de 1112 ms frente a una meta propuesta de 3000 ms.\
\- RNF-09 y RNF-10 parcialmente satisfechos.\
\
Referencias Git:\
\
\- V0: fc297e3c514cd2f0134bfc637f2a018aa6565f75.\
\- V1: 6ef0b35b661edf74b1cd680c79945353890cba2f.\
\- V2 funcional: 8495031c2620f4800839f443d1347218b335cce1.\
\- Árbol funcional V2: 6d4c2eae538c98ee1b4f11719f6ba322d2621b71.\
\- Cierre F12: de7165d60f95f60bf72e4636994faa8faf8f8c61.\
\- Rama actual: feature/mdd-fase-12-regresion.\
\
Lee obligatoriamente:\
\
\- AGENTS.md.\
\- docs/mdd/ESTADO_PROYECTO.md.\
\- docs/mdd/PLAN_MAESTRO.md.\
\- docs/mdd/ARQUITECTURA_MDD.md.\
\- docs/mdd/INFRAESTRUCTURA_MDD.md.\
\- docs/mdd/VALIDACION_V1.md.\
\- docs/mdd/RESULTADOS_REGRESION.md.\
\- docs/mdd/MATRIZ_TRAZABILIDAD.md.\
\- docs/mdd/MATRIZ_CUMPLIMIENTO.md.\
\- docs/mdd/pruebas/REGISTRO_DEFECTOS.md.\
\- docs/mdd/evidencias/f12/MATRIZ_DIFERENCIAL.md.\
\- Los workflows y scripts de integración continua existentes.\
\
No repitas la auditoría técnica ni las fases anteriores.\
\
\## 2. Protección del proyecto\
\
Verifica el estado real de Git.\
\
Crea una rama local:\
\
feature/mdd-fase-13-quality-gate\
\
Conserva los commits, referencias históricas y evidencias de todas las fases anteriores.\
\
Comprueba que el código funcional corresponde a V2.\
\
No sobrescribas modificaciones ajenas.\
\
No realices push, merge, publicaciones ni despliegues.\
\
\## 3. Rol y objetivo\
\
Actúa como responsable sénior de aseguramiento de calidad, DevOps e integración continua, especializado en:\
\
\- Desarrollo Basado en Modelos.\
\- Quality Gates.\
\- GitHub Actions.\
\- Testing automatizado.\
\- Seguridad de dependencias.\
\- Trazabilidad.\
\- Gestión de defectos.\
\- Control de versiones.\
\- Auditoría de software.\
\- Autorización humana de entregables.\
\
El objetivo es consolidar un mecanismo automatizado que permita determinar si una revisión del proyecto satisface sus criterios técnicos de calidad.\
\
La evaluación debe estar respaldada por evidencias reproducibles.\
\
El agente puede emitir una recomendación técnica, pero no sustituir la autorización humana definitiva.\
\
\## 4. Auditoría dirigida de CI existente\
\
Inspecciona los workflows actuales de .github/workflows/ y los scripts relacionados.\
\
Identifica:\
\
\- Jobs existentes.\
\- Dependencias entre jobs.\
\- Condiciones de ejecución.\
\- Pruebas unitarias.\
\- Pruebas de contratos.\
\- Lint.\
\- Typecheck.\
\- Builds.\
\- Auditoría de dependencias.\
\- Certificación funcional.\
\- Playwright.\
\- Publicación de reportes.\
\- Controles de seguridad.\
\- Criterios de fallo.\
\
Determina cuáles controles ya satisfacen los requisitos del Quality Gate.\
\
Identifica exclusivamente las brechas que deben cubrirse.\
\
No reemplaces workflows funcionales innecesariamente.\
\
No elimines ni debilites los controles existentes.\
\
\## 5. Diseño del Quality Gate\
\
Establece criterios verificables para:\
\
\### A. Calidad de los modelos\
\
\- Metamodelos válidos.\
\- PIM válidos.\
\- PSM válidos.\
\- Restricciones semánticas.\
\- Identificadores de trazabilidad.\
\
\### B. Transformaciones MDD\
\
\- Transformaciones M2M reproducibles.\
\- Transformaciones M2T reproducibles.\
\- Generación determinista.\
\- Código generado actualizado.\
\- Detección de deriva.\
\- Ausencia de modificaciones manuales indebidas.\
\- Uso efectivo de los artefactos generados.\
\
\### C. Calidad del código\
\
\- Lint.\
\- Typecheck.\
\- Compilación.\
\- Pruebas unitarias.\
\- Pruebas de caracterización.\
\- Pruebas de contratos.\
\
\### D. Calidad funcional\
\
\- Integración.\
\- Certificación oficial.\
\- Playwright.\
\- Regresión.\
\- Autorización.\
\- Persistencia.\
\- Conservación de los tres pilotos MDD.\
\
\### E. Seguridad\
\
\- Auditoría obligatoria de dependencias de producción.\
\- Tratamiento diferenciado de avisos de desarrollo.\
\- Ausencia de secretos en los artefactos.\
\- Protección de credenciales.\
\- Conservación de permisos y controles existentes.\
\
\### F. Calidad documental\
\
\- Trazabilidad.\
\- Evidencias vinculadas a revisiones Git.\
\- Registro de prompts.\
\- Registro de agentes.\
\- Resultados de regresión.\
\- Registro de defectos.\
\- Documentación de limitaciones.\
\
Distingue controles automáticos, controles documentales y controles que requieren aprobación humana.\
\
No introduzcas criterios cuantitativos arbitrarios ni declares aprobados objetivos que todavía no hayan sido autorizados.\
\
\## 6. Implementación de controles MDD en GitHub Actions\
\
Integra los controles MDD en los workflows existentes, preferentemente en .github/workflows/ci.yml si corresponde a la estructura real del repositorio.\
\
Incluye los comandos necesarios:\
\
\- npm run mdd:validate\
\- npm run mdd:transform\
\- npm run mdd:generate\
\- npm run mdd:check\
\- npm run mdd:test\
\
Respeta la semántica real de cada comando.\
\
Asegura que la comprobación de deriva se ejecute sobre los artefactos versionados antes de cualquier regeneración que pudiera ocultar diferencias.\
\
Comprueba que la regeneración produzca los mismos artefactos esperados.\
\
El workflow debe fallar cuando:\
\
\- Un modelo sea inválido.\
\- Exista una transformación incompatible.\
\- Los artefactos estén desactualizados.\
\- La generación no sea determinista.\
\- Una prueba MDD obligatoria falle.\
\
Utiliza los lockfiles existentes.\
\
Conserva la independencia de compilación y despliegue de los microservicios.\
\
No introduzcas dependencias o herramientas innecesarias.\
\
\## 7. Implementación del control consolidado\
\
Implementa un mecanismo reproducible que consolide los resultados obligatorios del proyecto.\
\
Reutiliza preferentemente los scripts existentes.\
\
Si resulta apropiado, crea un script o comando npm específico para las verificaciones locales del Quality Gate.\
\
Evita construir un segundo sistema de CI que duplique todos los workflows.\
\
Documenta:\
\
\- Entradas.\
\- Comandos.\
\- Orden de ejecución.\
\- Criterios de aprobación.\
\- Códigos de salida.\
\- Reportes.\
\- Tratamiento de fallos.\
\- Dependencias de infraestructura.\
\- Diferencias entre ejecución local y remota.\
\
El mecanismo no debe emitir un resultado aprobado cuando una verificación obligatoria haya fallado, sido omitida o carezca de evidencia aplicable.\
\
\## 8. Pruebas del propio Quality Gate\
\
Comprueba que los nuevos controles funcionen tanto en escenarios positivos como negativos.\
\
Utiliza copias temporales o fixtures aislados para demostrar que el Quality Gate detecta:\
\
\- Un PIM inválido.\
\- Un artefacto TypeScript generado desactualizado.\
\- Una diferencia entre PIM y PSM.\
\- Un fallo de pruebas obligatorio, cuando sea viable.\
\
Comprueba que el gate devuelve un código de salida distinto de cero ante errores.\
\
Restaura o elimina exclusivamente las copias temporales.\
\
Verifica posteriormente los modelos y artefactos canónicos mediante mdd:check.\
\
No alteres permanentemente reglas comerciales ni código generado.\
\
Reutiliza las pruebas negativas existentes cuando permitan comprobar el comportamiento del gate sin duplicar cobertura.\
\
\## 9. Reutilización de las evidencias de F12\
\
La revisión funcional V2 ya aprobó:\
\
\- 481 pruebas automatizadas.\
\- Certificación oficial de 13 pasos.\
\- Lint, typecheck y build de los once paquetes.\
\- Comparación diferencial.\
\- Recorridos funcionales.\
\- Verificaciones de los tres pilotos MDD.\
\
No repitas automáticamente todas estas ejecuciones.\
\
Verifica que los archivos funcionales, lockfiles, configuraciones relevantes y oráculos permanezcan intactos.\
\
Determina qué evidencias siguen siendo aplicables a la revisión actual y cuáles necesitan nuevas verificaciones debido a los cambios de CI.\
\
Ejecuta realmente los nuevos controles y las verificaciones afectadas.\
\
No atribuyas a la configuración nueva de GitHub Actions una ejecución remota que nunca ocurrió.\
\
Diferencia:\
\
\- Evidencia histórica aplicable.\
\- Verificaciones ejecutadas localmente en F13.\
\- Workflow configurado.\
\- Workflow ejecutado remotamente.\
\- Aprobaciones pendientes.\
\
No hagas push únicamente para ejecutar GitHub Actions.\
\
\## 10. Evaluación de los defectos pendientes\
\
Recupera los defectos registrados:\
\
\### F09-CRM-01\
\
Falta de clave de idempotencia exigida por el contrato de campañas.\
\
El defecto fue reproducido nuevamente durante F12 utilizando un doble, sin realizar envíos.\
\
Evalúa su severidad, impacto y riesgo residual.\
\
No lo corrijas durante esta fase ni generes envíos reales.\
\
\### Ventana de concurrencia de Pick & Pack\
\
Conserva el diagnóstico y las evidencias disponibles.\
\
Evalúa su impacto sobre la calidad del producto.\
\
No la declares resuelta.\
\
Para cada defecto determina:\
\
\- Requisito afectado.\
\- Severidad.\
\- Impacto.\
\- Probabilidad, cuando exista información suficiente.\
\- Riesgo residual.\
\- Medidas de mitigación.\
\- Si bloquea un criterio obligatorio.\
\- Recomendación de tratamiento.\
\- Decisión humana pendiente.\
\
No aceptes riesgos en nombre del usuario o del responsable humano.\
\
\## 11. Evaluación de RNF-09\
\
Recupera los objetivos cuantitativos propuestos.\
\
La fase 12 registró una latencia p95 de 1112 ms en 12 ventas, frente a una meta propuesta de 3000 ms.\
\
Conserva esta medición y sus limitaciones.\
\
Revisa los pendientes de:\
\
\- Retención.\
\- Restauración.\
\- Recuperación coordinada.\
\- Aprobación formal de objetivos.\
\
Determina si pueden verificarse de forma segura, reproducible y acotada utilizando las herramientas existentes.\
\
Si las mediciones restantes requieren una campaña extensa o una infraestructura no disponible, conserva el estado parcial y documenta el procedimiento futuro.\
\
No inventes mediciones ni simules aprobaciones humanas.\
\
No realices pruebas destructivas sobre las bases de datos principales.\
\
\## 12. Evaluación de RNF-10\
\
Recupera el informe de regresión.\
\
Distingue:\
\
\- Equivalencia de la adaptación MDD.\
\- Equivalencia de la refactorización.\
\- Diferencias intencionales de mantenimiento.\
\- Equivalencia funcional observada.\
\- Equivalencia visual.\
\- Cobertura pendiente.\
\
La fase 12 comprobó 233 valores equivalentes entre V1 y V2 y cinco de diez capturas idénticas píxel por píxel.\
\
Revisa las diferencias visuales documentadas en las otras cinco capturas.\
\
No asumas que representan regresiones ni que son irrelevantes sin evidencia.\
\
Si pueden caracterizarse mediante las evidencias existentes o verificaciones dirigidas, hazlo.\
\
Mantén RNF-10 parcial si la cobertura visual integral sigue pendiente.\
\
No alteres la interfaz para conseguir artificialmente capturas idénticas.\
\
\## 13. Matriz de control de calidad\
\
Genera una matriz consolidada con:\
\
\- ID del criterio.\
\- Requisito relacionado.\
\- Descripción.\
\- Obligatoriedad.\
\- Tipo de verificación.\
\- Comando o procedimiento.\
\- Evidencia.\
\- SHA evaluado.\
\- Resultado.\
\- Limitación.\
\- Responsable.\
\- Decisión.\
\
Clasifica los controles como:\
\
\- APROBADO.\
\- FALLIDO.\
\- BLOQUEADO.\
\- NO EJECUTADO.\
\- NO APLICABLE.\
\- PENDIENTE DE APROBACIÓN HUMANA.\
\
No confundas la aprobación de una campaña de pruebas con la ausencia absoluta de defectos.\
\
\## 14. Acta de control de calidad\
\
Genera:\
\
docs/mdd/ACTA_CONTROL_CALIDAD.md\
\
Incluye:\
\
1\. Identificación del proyecto.\
2\. Versión evaluada.\
3\. SHA completo y árbol Git.\
4\. Objetivo.\
5\. Alcance.\
6\. Responsable técnico.\
7\. Criterios de aceptación.\
8\. Resultados de MDD.\
9\. Resultados de código.\
10\. Resultados de testing.\
11\. Resultados de integración.\
12\. Seguridad.\
13\. Regresión.\
14\. Trazabilidad.\
15\. Estado de RNF-09.\
16\. Estado de RNF-10.\
17\. Defectos conocidos.\
18\. Riesgos residuales.\
19\. Limitaciones.\
20\. Dictamen técnico.\
21\. Recomendación de autorización.\
22\. Campo de aprobación humana.\
\
Emite uno de los siguientes dictámenes:\
\
\- APROBADO TÉCNICAMENTE.\
\- RECHAZADO.\
\- BLOQUEADO POR FALTA DE EVIDENCIA.\
\
Si existe un requisito obligatorio incumplido, no lo conviertas artificialmente en opcional.\
\
Si una verificación obligatoria no se ha ejecutado y carece de evidencia aplicable, no emitas una aprobación técnica completa.\
\
Distingue el dictamen de calidad del producto de la conclusión académica de esta fase.\
\
Incluye un campo explícito:\
\
APROBACIÓN HUMANA: PENDIENTE.\
\
Incluye espacios para responsable, fecha, decisión, firma y observaciones.\
\
No inventes firmas ni autorizaciones.\
\
\## 15. Evidencias\
\
Guarda los resultados nuevos en:\
\
docs/mdd/evidencias/f13/\
\
Incluye:\
\
\- Comandos ejecutados.\
\- Códigos de salida.\
\- Resultados de los controles.\
\- Pruebas positivas y negativas.\
\- Configuración de CI.\
\- Referencias a evidencias reutilizadas.\
\- SHA y árbol evaluados.\
\- Resultados del Quality Gate.\
\- Riesgos y limitaciones.\
\
Genera reportes sanitizados y reproducibles.\
\
Comprueba que las evidencias no contengan secretos, credenciales, cookies ni información personal.\
\
No copies masivamente las evidencias de fases anteriores si pueden vincularse mediante referencias verificables.\
\
\## 16. Protección de Docker y almacenamiento\
\
La fase 12 terminó con 24,80 GB libres en C:.\
\
Antes de realizar operaciones pesadas:\
\
\- Comprueba el espacio libre actual.\
\- Verifica el funcionamiento de Docker.\
\- Comprueba la necesidad real de cada compilación.\
\- Reutiliza imágenes y capas compatibles.\
\- Prioriza las comprobaciones locales que no requieran Docker.\
\- Monitoriza el almacenamiento.\
\
No reconstruyas las doce imágenes salvo necesidad demostrada.\
\
No repitas el gate oficial completo si la evidencia de F12 permanece aplicable y las nuevas comprobaciones no requieren repetirlo.\
\
Si necesitas ejecutar pruebas de integración, utiliza recursos aislados y datos sintéticos.\
\
Conserva los recursos principales.\
\
No ejecutes limpiezas globales destructivas.\
\
No elimines copias temporales ajenas ni evadas restricciones de seguridad.\
\
\## 17. Documentación y trazabilidad\
\
Genera o actualiza:\
\
\- docs/mdd/ACTA_CONTROL_CALIDAD.md.\
\- docs/mdd/QUALITY_GATE.md.\
\- docs/mdd/ESTADO_PROYECTO.md.\
\- docs/mdd/BITACORA.md.\
\- docs/mdd/PROMPTS.md.\
\- docs/mdd/DECISIONES.md.\
\- docs/mdd/MATRIZ_TRAZABILIDAD.md.\
\- docs/mdd/MATRIZ_CUMPLIMIENTO.md.\
\
Documenta cómo reproducir los controles localmente y mediante GitHub Actions.\
\
Registra el prompt realmente utilizado.\
\
Diferencia la revisión funcional V2 de la revisión que incorpora los controles de calidad.\
\
Conserva el historial de resultados iniciales, reintentos y limitaciones.\
\
No redactes todavía el informe académico final. Esa actividad corresponde a F14.\
\
\## 18. Optimización del consumo de tokens\
\
\- No repitas las fases anteriores.\
\- No vuelvas a analizar los 41 diagramas completos.\
\- No rediseñes la infraestructura MDD.\
\- Reutiliza las 481 pruebas existentes.\
\- Reutiliza las evidencias verificables de F12.\
\- Inspecciona únicamente archivos relevantes.\
\- Evita reconstrucciones innecesarias.\
\- No utilices subagentes innecesariamente.\
\- Guarda logs extensos en archivos.\
\- Evita documentación redundante.\
\- No corrijas defectos fuera del alcance.\
\- No conviertas esta fase en otra campaña indefinida de mantenimiento.\
\
\## 19. Criterios de aceptación\
\
La fase se considerará completada cuando:\
\
1\. Exista un Quality Gate formalmente definido.\
2\. Los controles MDD estén incorporados a la integración continua.\
3\. Los controles originales permanezcan intactos.\
4\. Los nuevos controles hayan sido comprobados localmente.\
5\. Se haya verificado la detección efectiva de errores.\
6\. Las evidencias reutilizadas tengan aplicabilidad justificada.\
7\. Exista una matriz consolidada de calidad.\
8\. Los defectos y riesgos residuales estén clasificados.\
9\. RNF-09 y RNF-10 tengan estados justificados.\
10\. Exista un acta de control de calidad.\
11\. El dictamen técnico esté respaldado por evidencias.\
12\. La aprobación humana permanezca pendiente.\
13\. El código funcional de V2 permanezca intacto.\
14\. La documentación esté actualizada.\
\
La fase de evaluación puede estar completada aunque el dictamen técnico no sea favorable.\
\
No declares satisfecha una verificación sin evidencia.\
\
\## 20. Entrega\
\
Presenta:\
\
\- Quality Gate implementado.\
\- Workflows modificados.\
\- Controles incorporados.\
\- Pruebas positivas y negativas.\
\- Verificaciones ejecutadas localmente.\
\- Evidencias reutilizadas.\
\- Estado de los tres pilotos MDD.\
\- Estado de RNF-09 y RNF-10.\
\- Defectos y riesgos residuales.\
\- Dictamen técnico.\
\- Estado de aprobación humana.\
\- Archivos creados y modificados.\
\- Estado de Git.\
\- Estado de Docker y almacenamiento.\
\- Preparación para F14.\
\
Crea un commit local con los cambios y evidencias correspondientes.\
\
No incluyas modificaciones ajenas ni secretos.\
\
No realices push, merge ni despliegues.\
\
Ejecuta exclusivamente la fase 13.\
\
No avances a la fase 14 sin autorización.
