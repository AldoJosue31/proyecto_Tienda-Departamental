# Encargo y reanudación · Fase 08-B

## Encargo original

````text
\# FASE 08-B — Resolución de bloqueos y cierre de la validación de V1\
\
\## Contexto\
\
La fase 08 emitió el dictamen V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.\
\
Los tres pilotos MDD están integrados y las verificaciones principales reportaron:\
\
\- 91/91 pruebas MDD.\
\- 472/472 pruebas locales totales.\
\- 11/11 paquetes aprobados.\
\- 12 imágenes Docker construidas.\
\- 14/14 pasos de certificación funcional.\
\- 1080/1080 solicitudes sin errores.\
\- 23/24 casos únicos de Playwright.\
\- 15/15 casos del gate de Playwright.\
\- Integración efectiva de M-01, M-03 y M-05.\
\
Se corrigió una regresión de empaquetado mediante .dockerignore.\
\
La rama actual reportada es feature/mdd-fase-08-validacion-v1.\
\
El commit base es:\
\
5c65a41f3ac7e6525b5f5a77033e2007c44a9d28\
\
El árbol corregido evaluado es:\
\
f2c576d69df7752fe175dbeb5cd6c1995d6563fe\
\
La corrección y las evidencias permanecen locales, sin commit.\
\
Lee:\
\
\- AGENTS.md.\
\- docs/mdd/ESTADO_PROYECTO.md.\
\- docs/mdd/VALIDACION_V1.md.\
\- docs/mdd/evidencias/v1/MATRIZ_V0_V1.md.\
\- docs/mdd/evidencias/v1/README.md.\
\- Las evidencias específicas de los bloqueos.\
\
No repitas la fase 08 completa.\
\
\## 1. Protección de los resultados existentes\
\
Verifica el estado real de Git.\
\
Conserva:\
\
\- La corrección de .dockerignore.\
\- Las evidencias de validación.\
\- Los resultados originales de V0 y V1.\
\- Los entregables de las fases 00 a 07.\
\- Los cambios ajenos del usuario.\
\
Establece un punto de control local que identifique con precisión el candidato MDD evaluado, aunque todavía no esté completamente validado.\
\
No alteres la referencia histórica V0.\
\
No realices push ni merge.\
\
\## 2. Auditoría de dependencias\
\
Investiga exclusivamente el fallo de la auditoría obligatoria de dependencias de CI.\
\
Identifica:\
\
\- Dependencias afectadas.\
\- Versiones instaladas.\
\- Dependencias directas y transitivas.\
\- Avisos de seguridad.\
\- Severidades.\
\- Paquetes y servicios afectados.\
\- Existencia de versiones corregidas.\
\- Compatibilidad de las correcciones.\
\- Exposición en producción y desarrollo.\
\- Resultados equivalentes de V0 y V1.\
\
Distingue vulnerabilidades reales de problemas de conectividad o del registro npm.\
\
Evalúa una estrategia de corrección mínima y compatible.\
\
Cuando exista una corrección segura que no requiera cambios arquitectónicos ni incompatibilidades relevantes, impleméntala en una rama o commit de mantenimiento independiente del candidato MDD original.\
\
No utilices npm audit fix --force.\
\
No realices actualizaciones masivas de dependencias.\
\
No elimines ni debilites el control obligatorio de auditoría de CI.\
\
No ignores vulnerabilidades para obtener artificialmente un resultado aprobado.\
\
Ejecuta nuevamente la auditoría y las verificaciones afectadas por cualquier modificación de dependencias.\
\
Si las correcciones requieren migraciones importantes, cambios incompatibles o decisiones de riesgo, documenta las alternativas y solicita autorización humana.\
\
\## 3. Defecto del mensaje de confirmación en Playwright\
\
Investiga el caso fallido de Playwright principal.\
\
El informe indica que V0 y V1 guardaron correctamente la entrega como DELIVERED, versión 5, pero el mensaje de confirmación desapareció al refrescarse la lista.\
\
Determina si el comportamiento corresponde a:\
\
\- Condición de carrera en la interfaz.\
\- Desmontaje prematuro de un componente.\
\- Reinicio del estado de notificaciones.\
\- Actualización de datos.\
\- Comportamiento esperado de una notificación temporal.\
\- Expectativa incorrecta de la prueba.\
\- Otro defecto demostrado.\
\
Inspecciona únicamente los componentes, hooks, estados y pruebas involucrados.\
\
Reproduce el problema en un entorno aislado.\
\
Conserva la evidencia de que el comportamiento también existe en V0.\
\
Si la prueba contiene una condición de sincronización incorrecta, corrige exclusivamente dicha sincronización sin debilitar su objetivo funcional.\
\
Si corresponde a un defecto real de interfaz, diseña una corrección mínima y no estética.\
\
Mantén cualquier corrección funcional separada de la integración MDD mediante un commit independiente.\
\
Conserva la apariencia, navegación, contratos, autorización y comportamiento comercial.\
\
No modifiques las expectativas únicamente para conseguir que la prueba apruebe.\
\
Ejecuta el caso afectado y los dos casos previamente omitidos dentro de su ejecución serial original.\
\
Comprueba que el mensaje de confirmación y la persistencia de la entrega satisfagan el comportamiento esperado.\
\
\## 4. Equivalencia y clasificación de las correcciones\
\
Diferencia claramente:\
\
A. Integración MDD.\
\
B. Correcciones de defectos preexistentes.\
\
C. Correcciones de infraestructura.\
\
D. Correcciones de seguridad.\
\
E. Correcciones de pruebas y fixtures.\
\
No atribuyas a MDD mejoras que procedan de correcciones independientes.\
\
Si se realizan correcciones de defectos preexistentes, conserva el candidato MDD anterior e identifica mediante Git la revisión de mantenimiento resultante.\
\
Documenta qué diferencias deberán considerarse durante la comparación V0/V1/V2 de la fase 12.\
\
No declares equivalencia absoluta si una corrección modifica intencionadamente un comportamiento observable.\
\
\## 5. Limpieza del entorno temporal\
\
Identifica la copia temporal del host y los archivos de credenciales sintéticas cuya eliminación fue bloqueada.\
\
Comprueba:\
\
\- Ruta exacta.\
\- Propósito.\
\- Propietario.\
\- Ausencia de archivos originales del usuario.\
\- Ausencia de dependencias activas.\
\- Que no formen parte del proyecto principal.\
\
No evadas restricciones de seguridad ni permisos.\
\
Si la eliminación continúa bloqueada, proporciona al usuario los comandos exactos para eliminar exclusivamente los recursos temporales identificados, previa revisión.\
\
No utilices comandos globales de eliminación.\
\
Verifica la conservación de los contenedores, redes y volúmenes principales.\
\
No publiques credenciales sintéticas ni reales.\
\
\## 6. Validaciones dirigidas\
\
Ejecuta las verificaciones afectadas por las correcciones.\
\
Incluye:\
\
\- Auditoría obligatoria de dependencias.\
\- Caso Playwright fallido.\
\- Casos seriales relacionados.\
\- Suite Playwright principal, cuando corresponda.\
\- Gate de Playwright.\
\- Pruebas web relacionadas.\
\- Lint, typecheck y build de paquetes afectados.\
\- mdd:check.\
\- mdd:test.\
\
Si las modificaciones de dependencias afectan múltiples servicios, amplía las verificaciones proporcionalmente a su impacto.\
\
Reutiliza las evidencias anteriores cuando puedas demostrar que los archivos ejecutables y las condiciones relevantes permanecen intactos.\
\
No atribuyas resultados de una revisión anterior a una revisión modificada sin verificar su aplicabilidad.\
\
\## 7. Actualización de evidencias\
\
Actualiza:\
\
\- docs/mdd/VALIDACION_V1.md.\
\- docs/mdd/evidencias/v1/MATRIZ_V0_V1.md.\
\- docs/mdd/ESTADO_PROYECTO.md.\
\- docs/mdd/BITACORA.md.\
\- docs/mdd/PROMPTS.md.\
\- docs/mdd/DECISIONES.md.\
\- docs/mdd/MATRIZ_TRAZABILIDAD.md.\
\- docs/mdd/MATRIZ_CUMPLIMIENTO.md.\
\
Conserva los informes originales y registra las nuevas ejecuciones de forma diferenciada.\
\
Documenta:\
\
\- Diagnósticos.\
\- Correcciones.\
\- Archivos afectados.\
\- Comandos.\
\- Resultados.\
\- SHA.\
\- Árbol Git.\
\- Evidencias.\
\- Limitaciones.\
\- Diferencias respecto a V0.\
\
Mantén documentada la ventana de concurrencia de Pick & Pack.\
\
Mantén RNF-09 pendiente de aprobación y de las mediciones todavía necesarias.\
\
Mantén RNF-10 pendiente de la comparación completa con V2.\
\
\## 8. Dictamen actualizado\
\
Emite uno de los siguientes resultados:\
\
\- V1 VALIDADA.\
\- V1 RECHAZADA POR REGRESIONES.\
\- V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.\
\
Justifica el resultado mediante evidencias reales.\
\
No declares completamente validada V1 si continúa fallando una verificación obligatoria.\
\
Si no es posible resolver un bloqueo preexistente sin ampliar excesivamente el alcance, documenta su impacto y la decisión humana requerida.\
\
\## 9. Optimización de tokens\
\
\- No repitas las fases 00 a 07.\
\- No rediseñes la infraestructura MDD.\
\- No vuelvas a analizar los 41 diagramas.\
\- No repitas innecesariamente la certificación de 30 minutos.\
\- No repitas verificaciones exitosas cuyos resultados sigan siendo aplicables.\
\- Inspecciona exclusivamente archivos relacionados con los bloqueos.\
\- Guarda logs extensos en archivos.\
\- No utilices subagentes innecesariamente.\
\- No amplíes el alcance.\
\
\## 10. Entrega\
\
Presenta:\
\
\- Diagnóstico de la auditoría de dependencias.\
\- Diagnóstico del caso Playwright.\
\- Correcciones realizadas.\
\- Resultados antes y después.\
\- Resultados de las verificaciones dirigidas.\
\- Estado de los tres pilotos MDD.\
\- Estado de los recursos temporales.\
\- Commits locales.\
\- SHA y árbol de la revisión finalmente evaluada.\
\- Dictamen actualizado de V1.\
\- Bloqueos restantes.\
\- Preparación para la fase 09.\
\
No realices push ni merge.\
\
Ejecuta exclusivamente el cierre de la fase 08.\
\
No comiences la fase 09 sin autorización.
````

## Reanudación

````text
Continúa la fase 08-B exactamente desde el punto en el que se interrumpió la ejecución debido al límite de uso de Codex.



Antes de continuar:

1. Comprueba el estado actual de Git, la rama, los commits y las modificaciones locales.
2. Identifica los archivos que alcanzaste a modificar antes de la interrupción.
3. Recupera los resultados de los comandos, pruebas, investigaciones y diagnósticos anteriores.
4. Comprueba si quedaron procesos activos, contenedores temporales o recursos de pruebas.
5. Determina cuáles actividades fueron completadas, cuáles quedaron parcialmente realizadas y cuáles siguen pendientes.

Conserva todo el progreso válido.



No reviertas cambios únicamente porque la ejecución fue interrumpida.



No repitas pruebas exitosas si sus evidencias siguen siendo aplicables.



Retoma los objetivos pendientes de la fase 08-B:

- Auditoría de dependencias.
- Defecto del mensaje de confirmación en Playwright.
- Validaciones dirigidas.
- Limpieza segura de recursos temporales.
- Actualización de documentación y evidencias.
- Dictamen definitivo de V1.
- Commits locales correspondientes.

Si alguna modificación quedó incompleta, verifica su consistencia antes de continuar.



Optimiza el consumo de tokens y reutiliza las investigaciones anteriores.



No repitas la fase 08 completa ni las fases anteriores.



No realices push ni merge a main.



Finaliza exclusivamente la fase 08-B. No avances a la fase 09 sin autorización.
````
