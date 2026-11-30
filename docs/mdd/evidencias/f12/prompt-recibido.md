# FASE 12 — Pruebas de regresión y comparación integral V0/V1/V2

## 1. Contexto

Las fases 00 a 11 ya fueron realizadas.

La fase 11 completó una refactorización estructural de Logistics mediante la extracción del mapeo de envíos, historial y seguimiento desde shipments.service.ts hacia shipments.mapping.ts.

Resultados de F11:

- Decisiones sintácticas: 100 → 96.
- Complejidad ciclomática máxima: 15 → 12.
- Definiciones del control de presencia de ubicación: 3 → 1.
- Profundidad máxima de control: 2 → 2.
- Líneas físicas: 428 → 513.
- 41/41 pruebas de Logistics antes y después.
- 18/18 pruebas de contratos antes y después.
- 91/91 pruebas MDD antes y después.
- 2/2 recorridos Playwright antes y después.
- 219 valores observables equivalentes.
- Captura del acuse de entrega idéntica byte por byte.
- Tres pilotos MDD conservados.

Referencias Git:

- V0: recupera y verifica el SHA y árbol registrados en F00.
- Candidato MDD original: 9236355.
- Mantenimiento F08-B: 33afcb6.
- V1 funcional validada: 6ef0b35b661edf74b1cd680c79945353890cba2f.
- Árbol V1: 1345a9df168f24b43b316b7cb694c40f8d876802.
- Fase 09: 5b38469.
- Fase 10: c47d84f.
- Caracterización de F11: 3770cac.
- V2 funcional: 8495031c2620f4800839f443d1347218b335cce1.
- Árbol V2: 6d4c2eae538c98ee1b4f11719f6ba322d2621b71.
- Cierre documental F11: 978bc7d.
- Rama actual: feature/mdd-fase-11-refactorizacion.

Lee obligatoriamente:

- AGENTS.md.
- AUDITORIA_TECNICA.md.
- docs/mdd/ESTADO_PROYECTO.md.
- docs/mdd/PLAN_MAESTRO.md.
- docs/mdd/VALIDACION_V1.md.
- docs/mdd/pruebas/PLAN_PRUEBAS.md.
- docs/mdd/pruebas/CATALOGO_CASOS_PRUEBA.md.
- docs/mdd/pruebas/REGISTRO_DEFECTOS.md.
- docs/mdd/pruebas/SIMULACION_USUARIOS.md.
- docs/mdd/refactorizacion/INFORME_REFACTORIZACION.md.
- docs/mdd/MATRIZ_TRAZABILIDAD.md.
- docs/mdd/MATRIZ_CUMPLIMIENTO.md.
- Las evidencias y el protocolo de comparación preparado durante F11.

No repitas la auditoría ni las fases anteriores.

## 2. Protección del proyecto

Verifica el estado real de Git y las referencias anteriores.

Crea una rama local:

feature/mdd-fase-12-regresion

Conserva todos los commits, entregables y referencias históricas.

Utiliza copias temporales o Git worktrees independientes para evaluar las revisiones anteriores.

No cambies destructivamente el directorio de trabajo principal.

No utilices git reset --hard, git clean destructivo ni mecanismos que eliminen modificaciones ajenas.

No alteres las referencias históricas de V0, V1 o V2.

No realices push ni merge.

## 3. Rol y objetivo

Actúa como ingeniero sénior de QA especializado en:

- Pruebas de regresión.
- Testing diferencial.
- Equivalencia funcional.
- Desarrollo Basado en Modelos.
- Refactorización.
- Microservicios.
- Sistemas distribuidos.
- Playwright.
- PostgreSQL.
- RabbitMQ.
- Integración continua.

El objetivo es comprobar formalmente qué comportamientos permanecen equivalentes entre V0, V1 y V2.

Distingue dos objetivos principales:

A. Demostrar que la adaptación MDD conserva el comportamiento original dentro de su alcance.

B. Demostrar que la refactorización de V2 conserva el comportamiento de V1.

No confundas el mantenimiento correctivo de F08 con las aportaciones de MDD o la refactorización de F11.

## 4. Identificación exacta de versiones

Verifica los SHA completos y árboles Git de:

- V0 original.
- Candidato MDD anterior al mantenimiento.
- V1 funcional validada.
- V2 funcional refactorizada.

Genera un inventario de las diferencias entre revisiones.

Clasifica los cambios en:

- Modelado.
- Infraestructura MDD.
- Integraciones MDD.
- Mantenimiento de seguridad.
- Correcciones funcionales independientes.
- Correcciones de pruebas.
- Refactorización.
- Documentación.

Utiliza V0, V1 validada y V2 como las tres referencias principales.

Utiliza el candidato MDD original como referencia adicional dirigida cuando sea necesario aislar los efectos del mantenimiento.

No es necesario ejecutar una cuarta campaña completa si las comparaciones específicas y las evidencias existentes permiten identificar dichos efectos.

## 5. Protocolo de equivalencia

Antes de ejecutar las pruebas, establece formalmente qué significa equivalencia para este proyecto.

Compara:

- Entradas.
- Salidas.
- Códigos HTTP.
- Mensajes de error.
- Estados de negocio.
- Autorización.
- Persistencia.
- Eventos.
- Historial.
- Efectos secundarios.
- Resultados visibles.
- Comportamiento de los usuarios.

Identifica valores no deterministas como UUID, timestamps y latencias.

Normalízalos únicamente mediante reglas justificadas y reproducibles.

No elimines diferencias semánticas.

Conserva los resultados originales además de los normalizados.

No declares equivalencia solamente porque todas las versiones tengan suites aprobadas.

## 6. Construcción de una matriz común de regresión

Recupera:

- Las pruebas originales de F01.
- Las pruebas de caracterización de F05, F06 y F07.
- Las regresiones de F08.
- El catálogo formal de F09.
- Los recorridos de usuario de F10.
- Las pruebas de caracterización de F11.

Construye una matriz común de casos comparables.

Distingue:

1. Pruebas aplicables a las tres versiones.
2. Pruebas exclusivas de MDD.
3. Pruebas de mantenimiento correctivo.
4. Pruebas específicas de refactorización.
5. Pruebas cuyo oráculo fue corregido posteriormente.
6. Casos no aplicables.
7. Casos bloqueados.

No ejecutes pruebas MDD sobre V0 como si debiera disponer de generadores.

No cuentes ejecuciones repetidas como casos únicos.

## 7. Preparación de entornos equivalentes

Utiliza configuraciones reproducibles y entornos Docker aislados.

Conserva:

- Datos sintéticos equivalentes.
- Fixtures equivalentes.
- Roles equivalentes.
- Configuración funcional equivalente.
- Versiones de infraestructura compatibles.
- Condiciones de ejecución comparables.

Respeta los lockfiles propios de cada revisión.

Cuando sea necesario incorporar pruebas nuevas sobre V0, utiliza una copia temporal e incorpora exclusivamente el harness de pruebas compatible, sin modificar su código funcional.

Registra cualquier adaptación del entorno o fixture.

No copies automáticamente las dependencias modernas de V2 hacia V0.

No utilices imágenes Docker obsoletas como si correspondieran a otra revisión.

## 8. Control prioritario de almacenamiento

F11 terminó con aproximadamente 30,67 GB libres en C:.

Comprueba el espacio actual antes de realizar operaciones pesadas.

Ejecuta las revisiones secuencialmente:

- Preparar V0.
- Ejecutar pruebas de V0.
- Guardar evidencias.
- Retirar exclusivamente los recursos temporales de V0.
- Preparar V1.
- Ejecutar pruebas de V1.
- Guardar evidencias.
- Retirar exclusivamente sus recursos temporales.
- Preparar V2.
- Ejecutar pruebas de V2.
- Guardar evidencias.
- Retirar exclusivamente sus recursos temporales.

Reutiliza imágenes y capas cuando su compatibilidad pueda demostrarse.

No mantengas tres stacks completos funcionando simultáneamente.

Establece un margen operativo de almacenamiento antes de cada build.

Monitoriza el disco durante compilaciones y pruebas.

Si el espacio resulta insuficiente, conserva el progreso y detén las operaciones pesadas antes de agotar el disco.

No ejecutes limpiezas globales destructivas.

Protege los contenedores, volúmenes, redes y datos principales.

## 9. Pruebas completas de la plataforma

Ejecuta las suites completas comparables de:

- Aplicación web.
- Auth.
- Catalog.
- Inventory.
- Pricing.
- Orders.
- Realtime.
- Analytics.
- Logistics.
- CRM.
- Notification.

Ejecuta las verificaciones pertinentes de:

- Lint.
- Typecheck.
- Build.
- Contratos.
- Integración.
- Certificación funcional.
- Playwright.

Sobre V1 y V2 ejecuta además los cinco comandos MDD y comprueba:

- Metamodelos válidos.
- PIM válidos.
- PSM actualizados.
- Código generado actualizado.
- Determinismo.
- Ausencia de deriva.
- Uso efectivo de los artefactos generados.

Diferencia las pruebas históricas de las nuevas ejecuciones.

Reutiliza evidencias anteriores únicamente cuando correspondan exactamente a la revisión funcional, configuración y oráculo requeridos, justificando su aplicabilidad.

No repitas pruebas pesadas por simple redundancia, pero ejecuta las verificaciones necesarias para establecer una comparación fiable entre las versiones.

## 10. Regresión de M-01 — Pick & Pack

Compara:

- Transiciones válidas.
- Transiciones inválidas.
- Estados terminales.
- Permisos.
- Asignación de repartidores.
- Dirección.
- Guardias.
- Control de versiones.
- HTTP 409.
- Historial.
- Eventos.
- Persistencia.
- Confirmación de entrega.

Comprueba especialmente las funciones de mapeo extraídas durante F11.

Verifica que V1 y V2 produzcan representaciones equivalentes de envíos, historial y seguimiento.

Reutiliza los casos de caracterización existentes.

Comprueba que la política generada continúe determinando las transiciones en V1 y V2.

## 11. Regresión de M-03 — Inventory

Compara:

- Existencias.
- Reservas.
- Disponibilidad.
- Inventario bajo.
- Inventario agotado.
- Umbral inclusivo.
- Umbral nulo.
- Umbral cero.
- Reabastecimiento.
- Movimientos.
- Restricciones SQL.
- Efectos persistentes.
- Operaciones atómicas.

Utiliza los mismos datos y expectativas para las versiones comparables.

Comprueba mediante PostgreSQL real los escenarios relevantes.

Verifica la conservación de los consumidores del código generado en V1 y V2.

## 12. Regresión de M-05 — RabbitMQ y Realtime

Compara:

- Contratos.
- Nombre y versión de eventos.
- Routing keys.
- Exchanges.
- Colas.
- Bindings.
- DLQ.
- Publicación mediante outbox.
- Consumo.
- Rechazo de mensajes inválidos.
- Recuperación.
- Autorización.
- Propagación mediante Socket.IO.
- Actualización de interfaces.

Utiliza RabbitMQ real y clientes Socket.IO cuando corresponda.

Comprueba la conservación de los contratos y bindings generados en V1 y V2.

Distingue las variaciones temporales de sistemas asíncronos de las diferencias funcionales.

No normalices errores de procesamiento ni pérdida de eventos.

## 13. Comparación visual y simulación de usuarios

Reutiliza los recorridos Playwright preparados durante F10.

Ejecuta escenarios comparables relacionados con los 11 perfiles cuando resulten pertinentes para RNF-10.

Comprueba:

- Navegación.
- Formularios.
- Catálogo.
- Compra.
- Caja.
- Inventario.
- Pick & Pack.
- Reparto.
- Panel administrativo.
- Actualizaciones Realtime.
- Permisos.

Utiliza la aserción de cookies corregida en F10 cuando sea compatible.

Para las comparaciones visuales conserva, cuando sea viable:

- Resolución.
- Viewport.
- Navegador.
- Fuentes.
- Datos.
- Idioma.
- Configuración regional.
- Estado visual.
- Condiciones de captura.

Compara capturas representativas mediante mecanismos reproducibles.

Distingue diferencias visuales reales de cambios asociados a datos dinámicos o condiciones de renderizado.

No modifiques la interfaz para conseguir que las capturas coincidan.

## 14. Tratamiento de las correcciones de mantenimiento

Considera expresamente las diferencias conocidas entre V0 y V1.

### Auditoría de dependencias

V0 y el candidato MDD original presentaron hallazgos de seguridad que fueron corregidos durante F08-B.

No modifiques las dependencias históricas para conseguir una aprobación artificial.

Registra los resultados de seguridad por separado de la equivalencia funcional.

### Confirmación de entrega

En V0, el mensaje podía desaparecer al refrescarse la lista.

La versión de mantenimiento corrigió este comportamiento.

Registra la diferencia como mejora funcional independiente y comprueba que V2 la conserva.

### Recuperación del consumidor RabbitMQ

V0 y el candidato MDD original podían conservar seis de siete unidades después de la cancelación y recuperación del broker.

F08-C corrigió el defecto mediante la asociación del manejador con el canal receptor y la confirmación posterior al COMMIT.

Comprueba que V1 y V2 conservan la restitución correcta y la idempotencia.

Utiliza las evidencias históricas y reproducciones dirigidas cuando corresponda.

No clasifiques esta mejora como una regresión introducida por la refactorización.

Tampoco declares que V0 y V1 son absolutamente idénticas en estos comportamientos.

### Correcciones de pruebas

Distingue:

- Sincronización del fixture de Pick & Pack.
- Corrección del falso positivo de cookies.
- Otras correcciones independientes de testing.

Utiliza oráculos correctos y conserva los resultados históricos.

## 15. Defectos pendientes

Mantén documentados:

- F09-CRM-01.
- Ventana de concurrencia del tablero Pick & Pack.
- RNF-09.
- RNF-10.

Ejecuta los casos diagnósticos pertinentes sin producir efectos reales ni enviar campañas.

Comprueba si los defectos se comportan de manera equivalente entre las revisiones evaluadas.

No corrijas los defectos dentro de F12.

No conviertas esta fase en otra intervención de mantenimiento.

Si aparece una regresión atribuible a F11, documenta su causa y bloquea la aprobación correspondiente. Cualquier corrección funcional deberá quedar separada y autorizada.

## 16. Evaluación de RNF-09

Recupera los objetivos cuantitativos propuestos y las mediciones anteriores.

Incluye las mediciones reproducibles disponibles cuando correspondan a las revisiones evaluadas.

Distingue:

- Latencia.
- Rendimiento.
- Recuperación.
- Retención.
- Estabilidad.
- Objetivos aprobados.
- Objetivos todavía pendientes de aprobación.

No declares satisfecho RNF-09 únicamente porque se hayan aprobado pruebas funcionales.

No inventes umbrales ni mediciones.

No repitas campañas extensas de rendimiento si sus resultados siguen siendo aplicables y están suficientemente documentados.

## 17. Evaluación de RNF-10

Emite una evaluación explícita de la equivalencia entre versiones.

Distingue:

A. Equivalencia V0 frente a la adaptación MDD.

B. Diferencias intencionales derivadas del mantenimiento independiente.

C. Equivalencia V1 frente a V2 después de la refactorización.

D. Equivalencia visual dentro de los escenarios comprobados.

E. Casos no comparables, bloqueados o no ejecutados.

No declares equivalencia absoluta de toda la plataforma si existen brechas relevantes.

Clasifica RNF-10 como cumplido, parcial o bloqueado según los criterios originales y las evidencias obtenidas.

Justifica su estado.

## 18. Matriz diferencial

Genera una matriz que incluya:

- ID de caso.
- Requisito.
- Modelo relacionado.
- Prioridad.
- Resultado esperado.
- Resultado V0.
- Resultado V1.
- Resultado V2.
- Comparabilidad.
- Diferencia observada.
- Clasificación.
- Evidencia.
- Decisión.

Clasifica cada comparación como:

- EQUIVALENTE.
- DIFERENCIA INTENCIONAL DE MANTENIMIENTO.
- REGRESIÓN.
- DEFECTO PREEXISTENTE.
- NO APLICABLE.
- BLOQUEADO.
- NO EJECUTADO.

Distingue la comparación funcional de la aprobación individual de las pruebas.

Conserva los valores originales y normalizados.

## 19. Validación de los artefactos MDD

Verifica que V1 y V2 conservan:

- Tres metamodelos.
- Tres PIM.
- Tres PSM.
- Tres transformadores M2M.
- Tres emisores M2T.
- Cuatro módulos TypeScript generados.
- Cinco comandos MDD.
- 91 pruebas MDD existentes, más las que legítimamente se hayan incorporado.

Compara hashes de los artefactos pertinentes.

Comprueba que la refactorización no haya debilitado el consumo efectivo del código generado.

No repitas las mutaciones completas de los tres pilotos si los artefactos, consumidores y evidencias correspondientes siguen siendo válidos.

## 20. Evidencias y documentación

Guarda las nuevas evidencias en:

docs/mdd/evidencias/f12/

Organiza los resultados por versión y campaña.

Registra:

- SHA y árbol Git.
- Configuración.
- Entorno.
- Lockfiles.
- Imágenes utilizadas.
- Comandos.
- Códigos de salida.
- Resultados individuales.
- Resultados diferenciales.
- Capturas.
- Hashes.
- Logs sanitizados.
- Defectos.
- Diferencias.
- Limitaciones.
- Estado de Docker.
- Almacenamiento.

Genera:

docs/mdd/RESULTADOS_REGRESION.md

Incluye:

1. Resumen ejecutivo.
2. Revisiones comparadas.
3. Protocolo de equivalencia.
4. Entornos.
5. Matriz de casos.
6. Resultados de las tres versiones.
7. Comparación de los tres pilotos.
8. Comparación visual.
9. Comparación de la refactorización.
10. Diferencias de mantenimiento.
11. Defectos preexistentes.
12. Regresiones.
13. Evaluación RNF-09.
14. Evaluación RNF-10.
15. Limitaciones.
16. Dictamen técnico.
17. Preparación para F13.

Actualiza:

- ESTADO_PROYECTO.md.
- BITACORA.md.
- PROMPTS.md.
- DECISIONES.md.
- MATRIZ_TRAZABILIDAD.md.
- MATRIZ_CUMPLIMIENTO.md.
- CATALOGO_CASOS_PRUEBA.md.
- REGISTRO_DEFECTOS.md.

Registra el prompt realmente utilizado.

## 21. Dictamen técnico

Emite resultados separados para:

- Equivalencia de la adaptación MDD.
- Equivalencia de la refactorización.
- Comparación visual.
- Calidad funcional de V2.
- Estado de RNF-10.

Clasifica V2 como:

- V2 VALIDADA EN EL ALCANCE DE REGRESIÓN.
- V2 RECHAZADA POR REGRESIONES.
- V2 PENDIENTE POR VERIFICACIONES BLOQUEADAS.

Justifica el dictamen mediante resultados reales.

Distingue defectos conocidos de regresiones introducidas.

No atribuyas aprobaciones humanas inexistentes.

La autorización técnica consolidada y el quality gate corresponden a F13.

## 22. Optimización del consumo de tokens y almacenamiento

- No repitas la auditoría inicial.
- No rediseñes los modelos.
- No repitas las fases anteriores.
- Reutiliza el protocolo de F11.
- Reutiliza pruebas y evidencias verificables.
- Ejecuta las versiones secuencialmente.
- Prioriza scripts reproducibles.
- Guarda logs extensos en archivos.
- Lee únicamente fragmentos relevantes ante errores.
- Evita subagentes innecesarios.
- No reconstruyas imágenes compatibles sin necesidad.
- No realices mantenimiento correctivo fuera del alcance.
- Evita ciclos indefinidos de reparación.
- Conserva el progreso si existe un bloqueo de infraestructura.

## 23. Criterios de aceptación

La fase estará completada cuando:

1. Las tres revisiones estén identificadas mediante Git.
2. Exista una matriz común de regresión.
3. Las verificaciones comparables obligatorias hayan sido ejecutadas o respaldadas por evidencia aplicable.
4. Los resultados estén comparados campo por campo cuando corresponda.
5. Las diferencias de mantenimiento estén clasificadas.
6. La refactorización esté evaluada independientemente.
7. Los tres pilotos MDD estén conservados.
8. La comparación visual esté respaldada por evidencias.
9. Las regresiones estén identificadas.
10. RNF-10 tenga un dictamen justificado.
11. Los bloqueos y limitaciones estén documentados.
12. Las matrices y documentos estén actualizados.
13. Exista una conclusión técnica verificable para F13.

No declares aprobados los criterios obligatorios bloqueados.

## 24. Entrega

Presenta un resumen con:

- SHA y árbol de V0, V1 y V2.
- Cantidad de casos comparables.
- Pruebas ejecutadas por versión.
- Pruebas aprobadas, fallidas y bloqueadas.
- Resultados equivalentes.
- Diferencias intencionales.
- Regresiones detectadas.
- Comparación visual.
- Estado de M-01, M-03 y M-05.
- Estado de RNF-09.
- Estado de RNF-10.
- Dictamen de V2.
- Estado de Docker.
- Espacio libre.
- Archivos creados y modificados.
- Estado de Git.
- Preparación para F13.

Crea un commit local de las evidencias y documentación.

No incluyas modificaciones ajenas ni secretos.

No realices push ni merge.

Ejecuta exclusivamente la fase 12.

No avances a la fase 13 sin autorización.
