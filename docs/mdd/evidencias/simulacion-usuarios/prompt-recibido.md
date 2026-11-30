\# FASE 10 — Simulación de perfiles de usuario mediante agentes y Playwright\
\
\## 1. Contexto\
\
Las fases 00 a 09 ya fueron realizadas.\
\
La fase 09 terminó en el commit local \`5b38469\`, rama \`feature/mdd-fase-09-testing\`, con árbol limpio.\
\
Resultados anteriores:\
\
\- 475/475 pruebas automatizadas aprobadas.\
\- 53 casos formales catalogados.\
\- 37 casos ejecutados.\
\- 35 aprobados.\
\- 2 fallidos.\
\- 9 bloqueados.\
\- 7 no ejecutados.\
\- Participación real del subagente \`/root/tester\`.\
\- 11 perfiles de usuario preparados.\
\- Tres pilotos MDD integrados y conservados.\
\
La revisión funcional validada de V1 es:\
\
\`6ef0b35b661edf74b1cd680c79945353890cba2f\`\
\
Lee obligatoriamente:\
\
\- AGENTS.md.\
\- docs/mdd/ESTADO_PROYECTO.md.\
\- docs/mdd/PLAN_MAESTRO.md.\
\- docs/mdd/VALIDACION_V1.md.\
\- docs/mdd/pruebas/PLAN_PRUEBAS.md.\
\- docs/mdd/pruebas/CATALOGO_CASOS_PRUEBA.md.\
\- docs/mdd/pruebas/REGISTRO_DEFECTOS.md.\
\- docs/mdd/pruebas/INFORME_AGENTE_TESTER.md.\
\- docs/mdd/MATRIZ_TRAZABILIDAD.md.\
\- Las evidencias relevantes de F09.\
\
No repitas la auditoría ni las fases anteriores.\
\
\## 2. Protección del proyecto\
\
Verifica el estado real de Git.\
\
Crea una rama local:\
\
\`feature/mdd-fase-10-simulacion-usuarios\`\
\
Conserva los entregables, commits y referencias históricas anteriores.\
\
No sobrescribas cambios ajenos.\
\
No realices push ni merge a main.\
\
\## 3. Rol y objetivo\
\
Actúa como ingeniero sénior de QA especializado en:\
\
\- Simulación de usuarios.\
\- Agentes de inteligencia artificial.\
\- Pruebas funcionales end-to-end.\
\- Playwright.\
\- Pruebas basadas en perfiles.\
\- Seguridad y autorización.\
\- Experiencia de usuario.\
\- Desarrollo Basado en Modelos.\
\
El objetivo es demostrar que un agente de IA puede asumir diferentes perfiles de usuario, interactuar realmente con la tienda departamental mediante un navegador y verificar sus resultados.\
\
No te limites a describir recorridos hipotéticos ni a generar scripts sin ejecutarlos.\
\
\## 4. Preparación del entorno\
\
Antes de iniciar:\
\
\- Comprueba el funcionamiento del motor Docker.\
\- Comprueba el espacio libre en C:.\
\- Inspecciona las imágenes locales.\
\- Verifica su correspondencia con la revisión funcional que será evaluada.\
\- Identifica qué imágenes pueden reutilizarse de forma segura.\
\
En F09 se reportaron 37,99 GB libres y 24 contenedores principales detenidos.\
\
Las imágenes locales no coincidían con las certificadas.\
\
No asumas que esos valores siguen vigentes.\
\
Reutiliza capas e imágenes compatibles cuando puedas comprobar su procedencia y contenido. Reconstruye únicamente las imágenes necesarias, sin utilizar imágenes obsoletas como si correspondieran a V1.\
\
Monitoriza el almacenamiento durante la preparación y ejecución.\
\
Si no existe espacio suficiente, detén las operaciones pesadas y documenta el bloqueo antes de agotar el disco.\
\
Utiliza Docker Compose aislado con:\
\
\- Nombre de proyecto independiente.\
\- Puertos independientes.\
\- Redes independientes.\
\- Volúmenes independientes.\
\- Credenciales sintéticas.\
\- Datos ficticios.\
\- Mailpit.\
\- Chromium y Playwright.\
\
No alteres los recursos ni los datos principales.\
\
No arranques, reconstruyas ni elimines los contenedores principales sin autorización.\
\
\## 5. Corrección de la aserción de cookies\
\
Antes de ejecutar los recorridos de autenticación, investiga exclusivamente F09-QA-A01.\
\
El tester encontró que una aserción de Playwright puede aprobar aunque falte una o ambas cookies de sesión.\
\
Reutiliza el diagnóstico de F09.\
\
Comprueba mediante navegador real el comportamiento de la aserción.\
\
Diseña casos negativos que verifiquen que la prueba falla cuando:\
\
\- Falta la primera cookie requerida.\
\- Falta la segunda cookie requerida.\
\- Faltan ambas cookies.\
\
Comprueba que aprueba cuando están presentes las cookies exigidas por el contrato real.\
\
Corrige únicamente la aserción defectuosa si se confirma el hallazgo.\
\
No modifiques la lógica de autenticación, los mecanismos de sesión ni la seguridad de las cookies para conseguir que la prueba apruebe.\
\
Conserva la evidencia del falso positivo original.\
\
Registra esta corrección de testing en un commit independiente.\
\
Si las nuevas comprobaciones revelan un defecto funcional real de autenticación, documenta su evidencia y no lo corrijas silenciosamente.\
\
\## 6. Estrategia de simulación mediante agentes\
\
Recupera los 11 perfiles definidos en el plan de pruebas de F09.\
\
Para cada perfil establece un prompt específico que incluya:\
\
\- Identidad ficticia.\
\- Rol operativo.\
\- Permisos reales.\
\- Objetivo.\
\- Contexto.\
\- Datos disponibles.\
\- Restricciones.\
\- Acciones permitidas.\
\- Criterios de éxito.\
\- Comportamiento esperado ante errores.\
\
El agente deberá asumir el perfil asignado y ejecutar las acciones correspondientes mediante herramientas reales de navegador o scripts Playwright.\
\
Distingue expresamente:\
\
\- Recorridos automatizados mediante scripts.\
\- Decisiones tomadas por el agente durante la simulación.\
\- Perfiles conceptuales.\
\- Subagentes realmente ejecutados.\
\
No afirmes que existieron 11 agentes independientes si un mismo agente desempeñó secuencialmente los 11 perfiles.\
\
Puedes utilizar un subagente real especializado en simulación si aporta valor.\
\
No crees once subagentes simultáneos.\
\
Registra todos los prompts efectivamente utilizados.\
\
\## 7. Simulación de los 11 perfiles\
\
\### USR-01 — Visitante\
\
Comprueba navegación, catálogo, búsqueda, filtros, información de productos e intento de acceder a funcionalidades restringidas.\
\
\### USR-02 — Cliente recién registrado\
\
Realiza registro mediante datos ficticios, verifica el correo utilizando Mailpit, comprueba el acceso antes y después de la verificación e inicia sesión.\
\
\### USR-03 — Cliente autenticado\
\
Explora productos, agrega artículos al carrito, modifica cantidades, confirma una compra utilizando los mecanismos de prueba disponibles y consulta el pedido.\
\
No realices pagos reales.\
\
\### USR-04 — Cliente que intenta comprar sin disponibilidad\
\
Intenta agregar o comprar un producto agotado y solicitar cantidades superiores a las disponibles.\
\
Comprueba los mensajes, restricciones y ausencia de inconsistencias de inventario.\
\
\### USR-05 — Cajero\
\
Accede a la interfaz correspondiente, selecciona productos, registra una venta física y verifica sus efectos sobre las existencias y el historial disponible.\
\
\### USR-06 — Encargado de inventario\
\
Consulta existencias, identifica productos con stock bajo, registra un movimiento o reabastecimiento permitido y verifica las cantidades resultantes.\
\
Relaciona los resultados con M-03.\
\
\### USR-07 — Preparador de pedidos\
\
Consulta los pedidos pendientes, ejecuta las transiciones permitidas de Pick & Pack y comprueba las guardias y restricciones correspondientes.\
\
Relaciona los resultados con M-01.\
\
\### USR-08 — Repartidor asignado\
\
Consulta los pedidos asignados, ejecuta las operaciones de reparto y confirma una entrega.\
\
Comprueba la persistencia de DELIVERED y la conservación del mensaje de confirmación corregido en F08-B.\
\
\### USR-09 — Repartidor no asignado\
\
Intenta consultar o modificar pedidos sobre los que no tiene autorización.\
\
Comprueba que las restricciones correspondientes se mantengan.\
\
\### USR-10 — Administrador\
\
Accede al panel administrativo, consulta información de negocio y comprueba funcionalidades de supervisión.\
\
Verifica las actualizaciones de stock mediante Realtime cuando corresponda.\
\
No ejecutes campañas reales de CRM.\
\
\### USR-11 — Usuario sin permisos\
\
Intenta acceder a páginas, operaciones y suscripciones restringidas.\
\
Comprueba la protección tanto en la interfaz como en el backend cuando resulte pertinente.\
\
No consideres suficiente ocultar un botón si el endpoint continúa permitiendo una operación no autorizada.\
\
Adapta todos los recorridos a las funcionalidades realmente existentes y a los perfiles definidos en F09.\
\
No inventes rutas, botones, permisos ni comportamientos.\
\
\## 8. Interacciones reales mediante navegador\
\
Utiliza Playwright para ejecutar realmente:\
\
\- Navegación.\
\- Clics.\
\- Formularios.\
\- Búsquedas.\
\- Selecciones.\
\- Confirmaciones.\
\- Autenticación.\
\- Cierre de sesión.\
\- Operaciones comerciales.\
\- Validaciones de permisos.\
\- Observación de actualizaciones Realtime.\
\
Reutiliza las suites E2E existentes.\
\
Añade únicamente los scripts necesarios para cubrir brechas de los perfiles.\
\
Utiliza contextos de navegador independientes cuando corresponda.\
\
Para recorridos que requieren interacción entre distintos usuarios, utiliza datos compartidos exclusivamente dentro del entorno aislado y documenta las dependencias.\
\
No sustituyas una interacción visual obligatoria por una llamada directa a la API.\
\
Las llamadas HTTP y consultas PostgreSQL pueden utilizarse como comprobaciones complementarias de los efectos persistentes.\
\
\## 9. Integración de los tres pilotos MDD\
\
Demuestra mediante los perfiles que los pilotos participan en recorridos funcionales reales.\
\
\### M-01 — Pick & Pack\
\
Comprueba que los usuarios autorizados pueden realizar las transiciones permitidas y que las transiciones inválidas son rechazadas.\
\
\### M-03 — Inventory\
\
Comprueba existencias disponibles, reservas, agotamiento, stock bajo y reabastecimiento mediante operaciones reales.\
\
\### M-05 — RabbitMQ y Realtime\
\
Utiliza al menos dos contextos de navegador cuando corresponda.\
\
Realiza una operación que modifique el stock y verifica que el usuario autorizado recibe la actualización correspondiente sin depender únicamente de una recarga manual.\
\
Vincula los resultados visuales con los eventos y efectos de negocio pertinentes.\
\
No repitas las mutaciones controladas de los modelos si las evidencias anteriores siguen siendo aplicables.\
\
No modifiques los modelos ni los artefactos generados.\
\
\## 10. Recuperación de casos pendientes de F09\
\
Revisa los nueve casos bloqueados y siete no ejecutados.\
\
Determina cuáles pueden comprobarse mediante los recorridos de navegador de esta fase.\
\
Ejecuta los que correspondan al alcance.\
\
Actualiza sus estados únicamente cuando exista evidencia nueva.\
\
Conserva los resultados históricos de F09.\
\
No contabilices un caso ejecutado repetidamente como varios casos únicos.\
\
\## 11. Tratamiento de defectos conocidos\
\
Conserva documentados:\
\
\- F09-CRM-01: falta de clave de idempotencia en CRM.\
\- F09-QA-A01: falso positivo en la comprobación de cookies.\
\- Ventana de concurrencia de Pick & Pack.\
\- RNF-09.\
\- RNF-10.\
\
No corrijas F09-CRM-01 durante esta fase.\
\
Si un recorrido depende de la funcionalidad afectada, utiliza únicamente un escenario aislado que no genere envíos reales o clasifica el caso como bloqueado.\
\
Si encuentras nuevos defectos, registra su descripción, severidad, reproducción, resultado esperado, resultado obtenido y evidencia.\
\
No transformes esta fase en una nueva intervención de mantenimiento.\
\
La única corrección previamente autorizada dentro de esta fase es la aserción de testing F09-QA-A01, si se confirma.\
\
\## 12. Evidencias visuales\
\
Genera evidencias reales mediante Playwright.\
\
Incluye, según corresponda:\
\
\- Capturas de pantalla.\
\- Reportes HTML o JSON.\
\- Trazas.\
\- Logs.\
\- Resultados de aserciones.\
\- Estado final de las operaciones.\
\- Evidencias de persistencia.\
\- Eventos observados.\
\- Videos únicamente cuando aporten valor y exista almacenamiento suficiente.\
\
Prioriza capturas representativas de cada perfil, evitando generar archivos innecesariamente grandes.\
\
No inventes capturas ni interacciones.\
\
Sanitiza credenciales, cookies, tokens, datos personales y otros secretos.\
\
No publiques estados de autenticación del navegador que puedan contener credenciales.\
\
Guarda las evidencias en:\
\
\`docs/mdd/evidencias/simulacion-usuarios/\`\
\
Organízalas por perfil y caso de prueba.\
\
\## 13. Informe de simulación\
\
Genera:\
\
\`docs/mdd/pruebas/SIMULACION_USUARIOS.md\`\
\
Incluye:\
\
1\. Objetivo.\
2\. Metodología.\
3\. Entorno y revisión Git.\
4\. Agentes realmente utilizados.\
5\. Los 11 perfiles.\
6\. Prompts utilizados.\
7\. Acciones realizadas.\
8\. Casos vinculados.\
9\. Resultados esperados.\
10\. Resultados obtenidos.\
11\. Evidencias visuales.\
12\. Defectos encontrados.\
13\. Relación con los tres pilotos MDD.\
14\. Limitaciones.\
15\. Conclusiones.\
\
Genera una matriz de resultados por perfil.\
\
Clasifica cada caso como:\
\
\- APROBADO.\
\- FALLIDO.\
\- BLOQUEADO.\
\- NO EJECUTADO.\
\- NO APLICABLE.\
\
Diferencia los perfiles completamente ejecutados de aquellos ejecutados parcialmente.\
\
Actualiza:\
\
\- ESTADO_PROYECTO.md.\
\- BITACORA.md.\
\- PROMPTS.md.\
\- DECISIONES.md.\
\- MATRIZ_TRAZABILIDAD.md.\
\- MATRIZ_CUMPLIMIENTO.md.\
\- CATALOGO_CASOS_PRUEBA.md.\
\- REGISTRO_DEFECTOS.md.\
\
\## 14. Validaciones finales\
\
Comprueba:\
\
\- Conservación del código funcional de V1.\
\- Conservación de los tres pilotos MDD.\
\- \`npm run mdd:check\`.\
\- Funcionamiento de las pruebas nuevas o modificadas.\
\- Validez de las aserciones.\
\- Trazabilidad de los resultados.\
\- Correspondencia entre las evidencias y la revisión ejecutada.\
\
No repitas innecesariamente las 475 pruebas automatizadas ni el gate oficial completo.\
\
Ejecuta las verificaciones afectadas por cualquier cambio de testing.\
\
Retira exclusivamente los recursos temporales creados durante esta fase.\
\
Comprueba la conservación del entorno principal.\
\
No utilices comandos globales de limpieza destructiva.\
\
Si una eliminación queda bloqueada por permisos, documenta las rutas exactas y no evadas las restricciones.\
\
\## 15. Optimización del consumo de tokens y almacenamiento\
\
\- No repitas las fases anteriores.\
\- Reutiliza el catálogo de 53 casos.\
\- Reutiliza las suites Playwright existentes.\
\- No reconstruyas imágenes innecesariamente.\
\- No ejecutes pruebas redundantes.\
\- No generes videos extensos sin justificación.\
\- Guarda logs detallados en archivos.\
\- Limita el uso de subagentes.\
\- No rediseñes la aplicación.\
\- No amplíes el alcance.\
\- Monitorea el espacio libre.\
\
\## 16. Criterios de aceptación\
\
La fase se considerará completada cuando:\
\
1\. Los 11 perfiles estén definidos formalmente.\
2\. Existan prompts específicos realmente utilizados.\
3\. Se hayan ejecutado interacciones reales mediante navegador.\
4\. Los recorridos estén vinculados con requisitos y casos de prueba.\
5\. Los resultados estén respaldados por evidencias verificables.\
6\. Los defectos estén registrados y clasificados.\
7\. Los tres pilotos MDD estén representados en los recorridos pertinentes.\
8\. La aserción de cookies haya sido verificada y corregida si corresponde.\
9\. Los resultados pendientes estén correctamente clasificados.\
10\. La documentación y las matrices estén actualizadas.\
11\. El código funcional y el entorno principal permanezcan protegidos.\
\
El objetivo es ejecutar los 11 perfiles completos. Si existen bloqueos, documenta su impacto y no declares ejecutados los recorridos pendientes.\
\
Distingue la finalización de la actividad de testing de la aprobación técnica del producto.\
\
\## 17. Entrega\
\
Presenta:\
\
\- Perfiles simulados de los 11 previstos.\
\- Perfiles completos, parciales y bloqueados.\
\- Casos ejecutados y sus resultados.\
\- Agentes realmente utilizados.\
\- Prompts registrados.\
\- Cantidad de capturas y evidencias.\
\- Resultado de F09-QA-A01.\
\- Estado de F09-CRM-01.\
\- Casos pendientes de F09 recuperados.\
\- Defectos nuevos.\
\- Estado de los tres pilotos.\
\- Espacio disponible y estado de Docker.\
\- Archivos creados y modificados.\
\- Estado de Git.\
\- Preparación para la fase 11.\
\
Crea un commit local con los entregables de F10, conservando cualquier corrección de pruebas en un commit independiente.\
\
No incluyas secretos ni modificaciones ajenas.\
\
No realices push ni merge.\
\
Ejecuta exclusivamente la fase 10.\
\
No avances a la fase 11 sin autorización.
