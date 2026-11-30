\# FASE 13-B — Corrección dirigida de F09-CRM-01 y reevaluación técnica\
\
\## Contexto\
\
F13 quedó completada con dictamen técnico RECHAZADO y aprobación humana PENDIENTE.\
\
El criterio obligatorio de CRM sigue fallando porque una solicitud de campaña sin Idempotency-Key alcanza el doble de transacción, incumpliendo el contrato existente.\
\
Referencias:\
\
\- V2 funcional: 8495031c2620f4800839f443d1347218b335cce1.\
\- Cierre F12: de7165d.\
\- Implementación CI: ee851df.\
\- Cierre F13: 2916b7a.\
\- Rama: feature/mdd-fase-13-quality-gate.\
\
Lee:\
\
\- AGENTS.md.\
\- docs/mdd/ESTADO_PROYECTO.md.\
\- docs/mdd/ACTA_CONTROL_CALIDAD.md.\
\- docs/mdd/MATRIZ_CONTROL_CALIDAD.md.\
\- docs/mdd/pruebas/REGISTRO_DEFECTOS.md, específicamente F09-CRM-01.\
\- Las evidencias de reproducción de F09 y F12.\
\- Los contratos y archivos estrictamente relacionados con CRM.\
\
\## 1. Autorización y protección\
\
Se autoriza exclusivamente la corrección independiente de F09-CRM-01.\
\
Crea una rama local maintenance/mdd-fase-13b-crm.\
\
Conserva V0, V1, V2 y los commits anteriores.\
\
No atribuyas esta corrección a MDD ni a la refactorización de F11.\
\
No realices push, merge ni despliegues.\
\
\## 2. Reproducción previa\
\
Reutiliza el diagnóstico y la prueba de reproducción existentes.\
\
Confirma:\
\
\- Qué operaciones requieren Idempotency-Key.\
\- Cómo establece el contrato su obligatoriedad.\
\- Qué respuesta corresponde a una clave ausente o inválida.\
\- Qué validaciones existen actualmente.\
\- Por qué la solicitud alcanza la transacción.\
\- Qué efectos secundarios podrían producirse.\
\
Ejecuta la prueba antes de modificar el código.\
\
Utiliza dobles o entornos aislados y datos sintéticos.\
\
No envíes campañas reales.\
\
\## 3. Corrección mínima\
\
Implementa exclusivamente la validación requerida por el contrato existente.\
\
Comprueba que las solicitudes sin una clave obligatoria sean rechazadas antes de abrir la transacción, persistir datos o enviar correos.\
\
Verifica los casos de clave ausente, vacía, inválida y válida según las reglas reales del contrato.\
\
Conserva:\
\
\- Contratos HTTP.\
\- Autorización.\
\- Códigos y mensajes establecidos.\
\- Reglas comerciales.\
\- Persistencia.\
\- Idempotencia.\
\- Comportamiento de solicitudes válidas.\
\- Interfaz visual.\
\- Los tres pilotos MDD.\
\
No introduzcas un sistema nuevo de idempotencia si el existente puede conservarse.\
\
No realices actualizaciones de dependencias ni refactorizaciones adicionales.\
\
\## 4. Pruebas de regresión\
\
Ejecuta exactamente la reproducción original después de la corrección.\
\
Comprueba:\
\
\- Rechazo de solicitudes sin la clave requerida.\
\- Ausencia de transacciones ante entradas rechazadas.\
\- Ausencia de persistencia y envíos indebidos.\
\- Funcionamiento de solicitudes válidas.\
\- Comportamiento ante solicitudes repetidas conforme al contrato.\
\- Conservación de la autorización.\
\
Incorpora las regresiones necesarias a la suite estándar de CRM.\
\
Asegura que el Quality Gate y CI detecten automáticamente una futura reaparición de F09-CRM-01.\
\
No debilites los oráculos ni elimines verificaciones existentes.\
\
\## 5. Validaciones dirigidas\
\
Ejecuta:\
\
\- Suite completa de CRM.\
\- Pruebas de contratos afectadas.\
\- Pruebas de regresión nuevas.\
\- Lint de archivos afectados.\
\- Typecheck y build de CRM.\
\- mdd:check.\
\- mdd:test.\
\- Los controles del Quality Gate afectados.\
\
Utiliza infraestructura real aislada cuando resulte necesaria para demostrar el cumplimiento del criterio obligatorio.\
\
No presentes pruebas mediante dobles como evidencia de integración real.\
\
Reutiliza las evidencias de F12 y F13 únicamente cuando su aplicabilidad pueda justificarse.\
\
No repitas las campañas completas V0/V1/V2 ni reconstruyas las doce imágenes sin necesidad demostrada.\
\
Si una verificación obligatoria requiere repetirse para aprobar la nueva revisión, ejecútala o conserva su estado bloqueado.\
\
\## 6. Reevaluación del Quality Gate\
\
Actualiza el resultado de F09-CRM-01 exclusivamente con evidencias reales.\
\
Comprueba que los nuevos casos formen parte de los controles obligatorios.\
\
Reevalúa el dictamen técnico consolidado.\
\
Emite:\
\
\- APROBADO TÉCNICAMENTE.\
\- RECHAZADO.\
\- BLOQUEADO POR FALTA DE EVIDENCIA.\
\
No emitas una aprobación automática solamente porque CRM haya sido corregido.\
\
Mantén documentados:\
\
\- Ventana de concurrencia de Pick & Pack.\
\- RNF-09 parcial.\
\- RNF-10 parcial.\
\- Hallazgos de dependencias de desarrollo.\
\- Ejecución remota de GitHub Actions pendiente.\
\
Determina si alguno constituye un impedimento obligatorio conforme a los criterios originales.\
\
No cambies la obligatoriedad de un requisito para conseguir la aprobación.\
\
La aprobación humana debe permanecer PENDIENTE.\
\
\## 7. Protección de almacenamiento\
\
F13 terminó con 21,41 GiB libres en C:.\
\
Comprueba el espacio actual antes de instalar dependencias o compilar imágenes.\
\
Prioriza las pruebas locales.\
\
No ejecutes builds pesados si no existe margen suficiente.\
\
Protege todos los recursos principales de Docker.\
\
No realices limpiezas globales destructivas.\
\
\## 8. Documentación y Git\
\
Guarda las nuevas evidencias en:\
\
docs/mdd/evidencias/f13/cierre-13b/\
\
Actualiza:\
\
\- ACTA_CONTROL_CALIDAD.md.\
\- MATRIZ_CONTROL_CALIDAD.md.\
\- QUALITY_GATE.md, cuando corresponda.\
\- REGISTRO_DEFECTOS.md.\
\- CATALOGO_CASOS_PRUEBA.md.\
\- ESTADO_PROYECTO.md.\
\- BITACORA.md.\
\- PROMPTS.md.\
\- DECISIONES.md.\
\- MATRIZ_TRAZABILIDAD.md.\
\- MATRIZ_CUMPLIMIENTO.md.\
\
Conserva el dictamen RECHAZADO original como evidencia histórica.\
\
Registra la corrección funcional en un commit independiente.\
\
Identifica la revisión de mantenimiento resultante mediante SHA y árbol Git.\
\
Conserva intacta la referencia histórica de V2.\
\
Diferencia los commits funcionales, de pruebas y documentales.\
\
\## 9. Entrega\
\
Presenta un resumen conciso con:\
\
\- Causa raíz de F09-CRM-01.\
\- Corrección implementada.\
\- Pruebas antes y después.\
\- Estado del defecto.\
\- Resultado actualizado del Quality Gate.\
\- Dictamen técnico.\
\- Evidencias aplicables y pendientes.\
\- Estado de los tres pilotos MDD.\
\- Commits locales.\
\- Preparación para F14.\
\
No repitas fases anteriores.\
\
No corrijas otros defectos fuera del alcance.\
\
No realices push ni merge.\
\
Ejecuta exclusivamente F13-B.\
\
No avances a F14 sin autorización.
