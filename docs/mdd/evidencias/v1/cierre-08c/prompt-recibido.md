# FASE 08-C — Corrección independiente de concurrencia y cierre de V1

## 1. Contexto

La fase 08-B resolvió los dos bloqueos originales:

- Auditoría obligatoria de dependencias de producción: 11/11 aprobadas, con cero hallazgos.
- Playwright principal: 7/7 aprobadas en ejecución serial.
- Pruebas locales: 472/472.
- Pruebas MDD: 91/91.
- Playwright del gate: 15/15 entre las ejecuciones realizadas.
- Lint, typecheck y compilación: 11/11 paquetes.
- Imágenes Docker: 12/12.

Sin embargo, el gate oficial de integración aprobó solamente 11/13 pasos en dos ejecuciones. El paso 12 aprobó 9/9 al ejecutarse por separado.

El bloqueo restante consiste en que, después de reiniciar RabbitMQ:

- Orders publica la cancelación.
- Logistics registra CANCELLED.
- Inventory conserva 6 de las 7 unidades esperadas.
- RabbitMQ registra un mensaje entregado sin ACK.

La condición de carrera fue reproducida con el consumidor idéntico de V0, el candidato MDD y la versión de mantenimiento.

Referencias Git:

- Punto de control MDD: 9236355.
- Expediente original: 3a84b99.
- Corrección de interfaz: 6ce91ac.
- Corrección de prueba: a28c415.
- Corrección de seguridad: 33afcb6.
- Cierre documental: 1117946.
- Rama: maintenance/mdd-fase-08b-cierre.

Lee AGENTS.md, ESTADO_PROYECTO.md, VALIDACION_V1.md, las evidencias de cierre-08b y la matriz V0/V1.

No repitas las investigaciones ya realizadas.

## 2. Autorización y alcance

Se autoriza expresamente investigar y corregir de manera independiente el defecto de concurrencia del consumidor identificado en la fase 08-B.

Esta intervención es de mantenimiento correctivo y no forma parte de las transformaciones MDD ni de la futura refactorización de V2.

Crea una rama local de mantenimiento, por ejemplo:

maintenance/mdd-fase-08c-concurrencia

Conserva los commits anteriores y la referencia histórica V0.

No realices push ni merge.

## 3. Diagnóstico dirigido

Recupera las evidencias existentes y determina la causa raíz exacta.

Inspecciona únicamente los archivos involucrados en:

- Consumo del evento de cancelación.
- Recuperación de conexiones RabbitMQ.
- Gestión de canales.
- ACK y NACK.
- Liberación de reservas.
- Devolución de existencias.
- Transacciones PostgreSQL.
- Reintentos.
- Idempotencia.
- Procesamiento concurrente.
- Recuperación después de desconexiones.

Determina si el mensaje sin ACK es causa, consecuencia o un síntoma independiente.

No asumas que la ausencia del ACK explica por sí sola la diferencia de inventario.

Comprueba si la ejecución aislada del paso 12 oculta una interacción con los pasos anteriores del gate oficial.

Reutiliza las trazas y reproducciones existentes.

## 4. Prueba de regresión previa

Antes de modificar el consumidor, crea una prueba dirigida que reproduzca de forma fiable el defecto.

Utiliza RabbitMQ y PostgreSQL reales en un entorno Docker Compose aislado.

Comprueba:

- Estado inicial de existencias y reservas.
- Cancelación del pedido.
- Interrupción y recuperación del broker.
- Procesamiento del evento.
- Estado final de Inventory.
- Estado final de Logistics.
- Confirmación del mensaje.
- Efectos de persistencia.

Incluye mecanismos de sincronización verificables para reproducir la condición de carrera.

Registra la evidencia del fallo antes de implementar la corrección.

Si el escenario no es determinista, registra las condiciones y frecuencia observada sin inventar resultados.

## 5. Corrección mínima

Implementa exclusivamente la corrección necesaria para eliminar la causa raíz demostrada.

Conserva:

- Contratos de eventos.
- Reglas comerciales.
- Topología canónica de RabbitMQ.
- Transactional Outbox.
- Autorización.
- Idempotencia.
- Transacciones.
- Restricciones SQL.
- Independencia de los microservicios.
- Los tres pilotos MDD.
- Interfaz visual.

Garantiza que un mensaje no pueda confirmarse prematuramente antes de consolidar los efectos persistentes correspondientes.

Verifica que los reintentos y las entregas repetidas no produzcan devoluciones duplicadas de existencias.

No introduzcas cambios arquitectónicos innecesarios.

No ocultes el problema aumentando arbitrariamente los tiempos de espera, deshabilitando pruebas, ignorando mensajes o debilitando los criterios del gate.

Si la corrección requiere un rediseño significativo, documenta las alternativas y detén esa ampliación del alcance.

## 6. Validación dirigida

Ejecuta la misma prueba de regresión utilizada antes de la corrección.

Comprueba, según corresponda:

- Restauración correcta de las siete unidades.
- Cancelación correctamente persistida.
- Confirmación del mensaje.
- Recuperación después de reiniciar RabbitMQ.
- Ausencia de devoluciones duplicadas.
- Tratamiento de mensajes repetidos.
- Consistencia ante operaciones concurrentes.
- Conservación del estado de Logistics.
- Conservación del funcionamiento de Inventory.

Ejecuta varias reproducciones independientes del escenario corregido.

Registra el número de ejecuciones y los resultados reales.

Ejecuta también:

- Pruebas específicas de los servicios afectados.
- Pruebas de contratos pertinentes.
- Lint.
- Typecheck.
- Builds afectados.
- mdd:check.
- mdd:test.
- Auditoría obligatoria de producción, cuando corresponda.

## 7. Gate oficial de integración

Una vez aprobadas las verificaciones dirigidas, ejecuta el gate oficial de integración completo, respetando su configuración, orden y criterios originales.

No sustituyas la ejecución completa por resultados acumulados de pasos independientes.

El objetivo es obtener 13/13 pasos aprobados en una misma ejecución oficial.

Comprueba especialmente la interacción entre los pasos anteriores y el paso 12.

Registra el resultado del paso 13 y determina si anteriormente fue omitido, bloqueado o fallido.

Si el gate vuelve a fallar, investiga exclusivamente la causa relacionada con esta intervención.

No inicies ciclos indefinidos de reparación ni incorpores correcciones de problemas ajenos sin autorización.

## 8. Separación de versiones

Conserva claramente diferenciadas:

- V0: aplicación original.
- Candidato MDD: 9236355.
- Versión de mantenimiento de F08-B.
- Versión de mantenimiento corregida en F08-C.
- V2: futura versión refactorizada.

Registra la corrección del consumidor como un commit independiente.

No atribuyas esta mejora a MDD.

Documenta la diferencia observable y cómo deberá tratarse en la comparación V0/V1/V2 de la fase 12.

No sobrescribas las evidencias históricas.

## 9. Protección del entorno

Utiliza exclusivamente recursos Docker aislados para las pruebas.

Conserva el proyecto principal, sus datos, contenedores, redes y volúmenes.

Retira únicamente los recursos temporales creados en esta intervención.

Las dos copias temporales del host pendientes de eliminación ya están documentadas en cierre-08b/limpieza.md.

No repitas indefinidamente los intentos de eliminación bloqueados por permisos ni evadas las restricciones de seguridad.

## 10. Evidencias y documentación

Guarda las nuevas evidencias en:

docs/mdd/evidencias/v1/cierre-08c/

Documenta:

- Causa raíz.
- Prueba fallida original.
- Corrección.
- Archivos afectados.
- Pruebas antes y después.
- Resultados del gate oficial.
- Comandos y códigos de salida.
- SHA y árbol Git evaluados.
- Diferencias respecto a V0.
- Estado de los tres pilotos MDD.
- Riesgos y limitaciones.

Actualiza:

- VALIDACION_V1.md.
- ESTADO_PROYECTO.md.
- BITACORA.md.
- PROMPTS.md.
- DECISIONES.md.
- MATRIZ_TRAZABILIDAD.md.
- MATRIZ_CUMPLIMIENTO.md.
- MATRIZ_V0_V1.md.

Mantén documentados RNF-09, RNF-10 y la ventana de concurrencia de Pick & Pack.

## 11. Dictamen

Emite un dictamen técnico actualizado:

- V1 VALIDADA.
- V1 RECHAZADA POR REGRESIONES.
- V1 PENDIENTE POR VERIFICACIONES BLOQUEADAS.

Distingue el candidato MDD original de la revisión de mantenimiento finalmente validada.

No declares aprobada una revisión si las verificaciones obligatorias fallaron o no son aplicables a su código actual.

## 12. Optimización de tokens

- No repitas las fases 00 a 07.
- No repitas el diagnóstico completo de F08-B.
- No vuelvas a investigar los dos bloqueos ya resueltos.
- Reutiliza las evidencias verificables.
- Ejecuta primero pruebas dirigidas.
- Ejecuta el gate completo cuando la corrección esté preparada.
- Repite otras verificaciones únicamente cuando su aplicabilidad haya cambiado.
- Guarda logs extensos en archivos.
- No utilices subagentes innecesariamente.
- No rediseñes la infraestructura MDD.

## 13. Entrega

Presenta un resumen conciso con:

- Causa raíz.
- Corrección implementada.
- Pruebas antes y después.
- Existencias esperadas y obtenidas.
- Estado de ACK y recuperación.
- Resultado del gate oficial.
- Estado de M-01, M-03 y M-05.
- Commits locales.
- Dictamen definitivo.
- Bloqueos restantes.
- Preparación para la fase 09.

Ejecuta exclusivamente la fase 08-C.

No realices push ni merge.

No comiences la fase 09 sin autorización.
