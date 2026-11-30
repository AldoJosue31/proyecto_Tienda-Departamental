# Acta de control de calidad · Fase 13

**Estado vigente del producto · BLOQUEADO POR FALTA DE EVIDENCIA.** Certificación remota aprobada para `652828a58ecb65ae5a972205dad1b18832dbe939`. Aprobación humana **PENDIENTE**. Los cortes F13 y F13-B conservan sus dictámenes históricos. [Cierre remoto](#cierre-documental-de-certificación-remota-f15)

## Identificación, alcance y aceptación

| Campo | Registro |
| --- | --- |
| Proyecto | Tienda departamental web y diez microservicios. Proyecto de Desarrollo Basado en Modelos. |
| Fecha | 29 de noviembre de 2026, Ciudad de México. |
| Producto evaluado | V2 funcional, commit `8495031c2620f4800839f443d1347218b335cce1`, árbol `6d4c2eae538c98ee1b4f11719f6ba322d2621b71`. |
| Revisión de los controles | `ee851df7133d7c717ac5b74aa93757553e9f910c`, árbol `6fc58e31adfd311cff1384549c1b6476169c1fad`, rama local `feature/mdd-fase-13-quality-gate`. El cierre posterior agrega el expediente de F13. |
| Base de evidencias | Cierre F12 `de7165d60f95f60bf72e4636994faa8faf8f8c61`, árbol `ac91e7ba0f24feb8aa478b00e3a9fa1bb797b79d`. |
| Responsable técnico | Agente principal Codex, responsable de la evaluación técnica y el registro de evidencia. |
| Objetivo | Establecer y comprobar controles de calidad reproducibles por revisión, evaluar V2 y entregar una recomendación al responsable humano. |
| Alcance y aceptación | Modelos, transformaciones, código, suites y contratos, integración, seguridad, regresión, trazabilidad y riesgos. Los criterios obligatorios requieren evidencia favorable aplicable. El resultado de CI, el dictamen de producto y la autorización humana tienen evidencias y responsables propios. |

[Controles y responsables](MATRIZ_CONTROL_CALIDAD.md) · [Expediente reproducible](evidencias/f13/README.md).

## Resultados técnicos y trazabilidad

| Superficie | Resultado y procedencia |
| --- | --- |
| MDD | Verificación local de los cinco comandos. Tres PIM y tres PSM válidos, siete salidas canónicas sin deriva, 91 pruebas MDD y contratos de tipos. Los ensayos aislados rechazaron un PIM inválido, TypeScript alterado, desalineación PIM/PSM y un fallo deliberado de Vitest. [Ejecución F13](evidencias/f13/gate-local.json) |
| Código y testing | F12 aprobó 481/481 pruebas, incluidas caracterización y contratos, y lint, tipos y build en los once paquetes. El build inicial web y su reconfirmación con instalación física conservan registros. F13 comprobó el lint y la sintaxis de la pieza nueva. [Suites F12](evidencias/f12/suites.json) · [Ejecuciones F13](evidencias/f13/README.md) |
| Integración | Certificación local F12 de 13/13 en V2 con autorización, persistencia, Playwright y recuperación de cancelación. Ese protocolo omitió la estabilidad de 30 minutos. Los 14 pasos configurados con estabilidad para el runner remoto conservan su estado **NO EJECUTADO** en F13. [Gate V2](evidencias/f12/v2/gate.json) · [Workflow](../../.github/workflows/ci.yml) |
| Pilotos | **M-01** conserva política generada y guardia de versión en Logistics, entrega e historial. **M-03** conserva reglas generadas, límites, reserva y saldo de Inventory. **M-05** conserva el contrato, binding, entrega y actualización visible autorizada entre Inventory, RabbitMQ y Realtime. [Matriz diferencial](evidencias/f12/MATRIZ_DIFERENCIAL.md#matriz-diferencial-de-regresión) |
| Seguridad | 11/11 grafos de producción con cero hallazgos en la consulta de F13. La consulta web que incluye desarrollo devolvió un alto y nueve moderados, fuera del umbral de producción. CI conserva permisos del workflow y reportes de release permitidos. La evidencia nueva se limita a conteos, estados, hashes, rutas de repositorio y datos del encargo. [Auditoría F13](evidencias/f13/seguridad.json) · [Tratamiento](QUALITY_GATE.md#resultado-remoto-y-evaluación-de-una-revisión) |
| Trazabilidad | Identidad de entradas funcionales, locks, consumidores, oráculos y evidencias F12. Se archivan el encargo recibido y la actividad del agente principal, comandos, estados y límites. [Trazabilidad](MATRIZ_TRAZABILIDAD.md#quality-gate--fase-13) · [Evidencias F13](evidencias/f13/README.md) |

## Regresión y RNF-10

**RNF-10 parcial.** F05–F07 respaldan la equivalencia de la adaptación MDD en sus fronteras dirigidas. F11 caracteriza la extracción de mapeos de Logistics y F12 registra **233/233 valores equivalentes** entre V1/V2, con **6/6 recorridos** comunes aprobados por revisión tras reconfirmar USR-01 en V2. El historial distingue los cambios intencionales de mantenimiento en seguridad, acuse y restitución RabbitMQ. El acuse es la única diferencia observada frente a V0 en el diferencial común. [Resultados F12](RESULTADOS_REGRESION.md) · [Identidad de consumidores](evidencias/f12/identidad-consumidores.json).

La revisión de F13 cotejó las cinco parejas V1/V2 no idénticas de las diez capturas de escritorio en Chromium. Se conservan los originales, hashes y rectángulos sin máscara. Las otras cinco capturas, incluido el acuse, coinciden píxel por píxel. [Comparación](evidencias/f12/visual.json).

| Escena | Píxeles distintos de 1.440.000 | Caracterización observada |
| --- | ---: | --- |
| USR-03 · Detalle de pedido | 1.360 | Folio sintético y horas de registro y actualización distintos. Estado confirmado, cantidades y total coinciden. [V1](evidencias/f12/v1/perfiles/USR-03/vista.png) · [V2](evidencias/f12/v2/perfiles/USR-03/vista.png) |
| USR-04 · Agotado | 13.060 | Diferencia confinada al botón de confirmación, cuyo fondo tiene otro tono en la captura. El aviso de stock y el rechazo del recorrido coinciden. El estado exacto del puntero queda por controlar. [V1](evidencias/f12/v1/perfiles/USR-04/agotado.png) · [V2](evidencias/f12/v2/perfiles/USR-04/agotado.png) |
| USR-05 · Venta física | 16.798 | Folio, hora y presentación transitoria del aviso de venta. Ambas capturas muestran confirmación y saldo visible de seis unidades. La fase de animación queda por fijar. [V1](evidencias/f12/v1/perfiles/USR-05/vista.png) · [V2](evidencias/f12/v2/perfiles/USR-05/vista.png) |
| USR-07 · Operación | 1.330 | Horas del historial operativo en distinto momento de ejecución. La secuencia Enviado, Empacando y Pendiente coincide. [V1](evidencias/f12/v1/perfiles/USR-07/vista.png) · [V2](evidencias/f12/v2/perfiles/USR-07/vista.png) |
| USR-10 · Dashboard | 2.125 | Hora de sincronización y proyección y lecturas distintas de latencia Realtime. La UI muestra conexión activa y el oráculo comprueba la actualización de stock. [V1](evidencias/f12/v1/perfiles/USR-10/vista.png) · [V2](evidencias/f12/v2/perfiles/USR-10/vista.png) |

La evidencia funcional y la caracterización visual sostienen el dictamen de regresión de F12 en su alcance. La equivalencia visual integral requiere ampliar dispositivos, tamaños, estados interactivos y cobertura, y controlar reloj, datos, puntero y animaciones con el protocolo de RNF-10. Las diferencias de captura quedan registradas como observaciones. [Protocolo](ARQUITECTURA_MDD.md#rnf-10--equivalencia-entre-revisiones).

## RNF-09 · Rendimiento, retención y recuperación

**RNF-09 parcial.** V2 observó p95 **1.112 ms** en 12 ventas sintéticas desde la solicitud HTTP hasta el saldo visible, en Docker local y un navegador. Hubo recuperación de snapshot tras reconexión. El escenario se compara con la meta propuesta de **3.000 ms**. F01 aporta su propia referencia de **1.080/1.080** en 30 minutos y p95 de 29 ms. La estabilidad de esa revisión y la restitución de stock de F12 tienen alcances distintos de la disponibilidad de V2 y del RPO/RTO coordinado. La aprobación formal de objetivos sigue pendiente. [Serie de V2](evidencias/f12/v2/verification-inventory-browser-latency.json) · [Objetivos](ARQUITECTURA_MDD.md#rnf-09--objetivos-propuestos-sujetos-a-aprobación).

| Dimensión | Evaluación dirigida y procedimiento pendiente |
| --- | --- |
| Retención | La clave primaria de `logistics_couriers` y la actualización sobre la misma fila sustentan un máximo estructural de una posición actual por repartidor. El límite de 24 h desde el cierre es propuesto. Para medirlo, acordar el alcance y revisar en una copia aislada, con datos sintéticos y reloj controlado, T−1 s, T y T+1 s. Inventariar fila, eventos/outbox, DLQ, logs y copias según sus plazos propios. [Migración](../../services/logistics-service/migrations/002_courier_tracking.sql) · [Protocolo](ARQUITECTURA_MDD.md#rnf-09--objetivos-propuestos-sujetos-a-aprobación) |
| Restauración y recuperación coordinada | Los scripts existentes ensayan copias privadas y restauración PostgreSQL/RabbitMQ en clones. El ensayo integral puede detener escritores y broker. Requiere un stack desechable, espacio para clones y snapshots y un corte coordinado. Registrar operaciones confirmadas antes del corte, comparar las recuperadas, documentar aparte las posteriores y cronometrar hasta salud y los tres pilotos. El RPO propuesto es cero operaciones confirmadas perdidas antes del corte. El RTO candidato se compara con la mediana de tres restauraciones V0 equivalentes. F13 no hizo esa campaña. [Recuperación](../recuperacion.md) · [Script de ensayo](../../scripts/backup-release.mjs) |
| Disponibilidad | Repetir el ensayo de 180 rondas en 30 minutos con los endpoints de la propuesta, datos sintéticos y stack aislado para V2. Registrar timeouts y respuestas esperadas. El alcance es la ventana de ensayo. [Estabilidad](../../scripts/verify-stability.mjs) |

## Defectos, riesgos residuales y decisión

| Defecto y requisito | Severidad, impacto y probabilidad | Riesgo, mitigación y obligatoriedad | Tratamiento recomendado y decisión humana |
| --- | --- | --- | --- |
| F09-CRM-01 · RF-16, RNF-03 | Media, P1 en registro. La solicitud sin clave exigida alcanza el doble de transacción. CRM y el BFF pueden fabricar una clave. Los intentos lógicos repetidos con claves nuevas podrían producir campañas y correos duplicados. Frecuencia operativa desconocida. | Riesgo residual de duplicación en solicitudes sin clave o con reintentos mal formados. Usar la misma clave explícita por operación y reintento reduce exposición. El contrato vigente exige la clave y el control **QG-CR-01 FALLA**, aunque el caso de creación con clave apruebe. | Confirmar la frontera contractual y tratar en mantenimiento. Probar ausencia antes de transacción y outbox, y reintento con la misma clave usando SMTP capturado. Decisión del responsable pendiente. F12 usó un doble sin escritura ni envío. [Contrato](../arquitectura.md#fase-12-campañas-y-notification) · [Diagnóstico](evidencias/f12/v2/crm-f09-diagnostic.log) |
| HIST-PP-UI · RF-14, PP-06 | Media por interrupción recuperable del flujo, P1 en registro. Empacar mientras se confirma la asignación puede enviar una versión anterior. Probabilidad condicionada a la latencia y el momento de interacción, sin frecuencia cuantificada. | HTTP 409 protege la escritura, el estado, el historial y el outbox. Esperar asignación visible y reintentar después de sincronizar reduce el impacto. El recorrido sincronizado y la guardia obligatoria aprobaron. El defecto interactivo permanece abierto. | Programar la coordinación del botón con la asignación y probar latencia inducida en el navegador. El responsable debe decidir tratamiento y prioridad. [Traza y contención](evidencias/f05/DIAGNOSTICO_HTTP_409.md#clasificación-y-puerta-de-integración) |

Las limitaciones de mayor impacto son la falta de una ejecución remota del workflow nuevo, la estabilidad pendiente de V2 y la cobertura parcial de RNF-09/RNF-10. Los resultados por escenario, fecha y revisión conservan esas fronteras. [Matriz](MATRIZ_CONTROL_CALIDAD.md) · [Registro de defectos](pruebas/REGISTRO_DEFECTOS.md#seguimiento-de-fase-13).

## Dictamen y autorización

**Dictamen técnico de calidad del producto · RECHAZADO.** F09-CRM-01 incumple el contrato obligatorio de idempotencia y conserva evidencia aplicable a V2. El resultado local favorable de MDD y la validación histórica de regresión siguen vigentes en sus alcances. La ejecución remota y los criterios con evidencia parcial siguen pendientes.

**Conclusión de F13.** Evaluación completada con controles automatizados, pruebas del gate, matriz y acta. El expediente queda preparado como entrada documental de F14, sujeto a su autorización separada.

**Recomendación técnica.** Aplazar la autorización de entrega integral hasta tratar el incumplimiento contractual y completar la evidencia obligatoria pendiente. Elevar al responsable los objetivos operativos y las decisiones de riesgo.

APROBACIÓN HUMANA: PENDIENTE.

| Campo | Registro de la autoridad |
| --- | --- |
| Responsable | ______________________________ |
| Fecha | ______________________________ |
| Decisión | ______________________________ |
| Firma | ______________________________ |
| Observaciones | ______________________________ |

## Reevaluación F13-B

**Mantenimiento evaluado** `ffd26879e973895bc480cbf255905131827c5b8a`, árbol `9f3432e4aaa6d5d5f1d1677ee6aa8ea02c0efb42`. La corrección funcional está en `aa2de15d75a7217076efcf6e0657432103e4d8c6`, árbol `0e1972eb6f2403e0d2a8e0319d2d77a24e86a0b0`. Base `2916b7aee9354051c53a0a03a07efbd737a5e6b1`, con el dictamen **RECHAZADO** de F13 para V2 histórica. La corrección es mantenimiento independiente de MDD y de la refactorización de F11. [Identidades, alcance y comandos](evidencias/f13/cierre-13b/README.md).

**QG-CR-01 APROBADO. F09-CRM-01 corregido en mantenimiento.** El reproductor original falló antes y aprobó después. BFF y CRM rechazan ausencia, vacío y espacios antes de reenviar o abrir una transacción. CRM conserva el máximo de 200 caracteres. Las regresiones estándar de web y CRM fallan con los blobs de la base cuando reaparece la fabricación de una clave. En PostgreSQL aislado, siete rechazos dejaron cero transacciones y escrituras. La operación válida y su reintento devolvieron 202 con la misma campaña y una sola fila de outbox pendiente. Una solicitud distinta con la misma clave devolvió 409. Hubo cero despachos. [Validación local](evidencias/f13/cierre-13b/controles-locales.json) · [Integración dirigida](evidencias/f13/cierre-13b/postgres.json).

| Control original | Estado y efecto sobre el dictamen de mantenimiento |
| --- | --- |
| QG-MD-01 a QG-MD-04 | Comprobaciones MDD aprobadas, 91/91 y siete huellas canónicas. Los oráculos y consumidores de M-01, M-03 y M-05 mantienen la evidencia F12 por identidad de código y entradas. |
| QG-CO-01 y QG-CO-02 | Web y CRM tienen pruebas, tipos, lint aplicable y builds locales aprobados. Los demás paquetes conservan sus insumos y evidencia histórica. |
| QG-FU-01 | La parte de CRM se comprobó con BFF aislado mediante dobles y HTTP real de CRM con PostgreSQL desechable. **BLOQUEADO** para acreditar la certificación integrada completa de esta revisión. Dos verificadores de release invocan el endpoint modificado. |
| QG-PP-01 | Aprobado en su alcance histórico de recorrido sincronizado y guardia de versión. La ventana de concurrencia de Pick & Pack sigue abierta como riesgo residual. |
| QG-SE-01 y QG-SE-02 | Producción 11/11, sin hallazgos. El grafo web que incluye desarrollo conserva uno alto y nueve moderados. QG-SE-02 mantiene su tratamiento de seguimiento. |
| QG-CI-01 y QG-CI-02 | Configuración intacta y casos obligatorios cubiertos por los jobs existentes. GitHub Actions remoto **NO EJECUTADO**. El criterio para acreditar CI remoto sigue pendiente. |
| QG-OP-01 a QG-OP-04 | RNF-09 parcial. Se conserva la medición de V2 de 1.112 ms en el escenario de 12 ventas. Siguen pendientes estabilidad de la revisión actual, retención, recuperación coordinada y aprobación de metas. |
| QG-FU-02 y QG-VI-01 | RNF-10 parcial. F12 conserva la equivalencia observada para la selección original. F13-B agrega el cambio contractual intencional de CRM, con controles de autorización e idempotencia. Queda pendiente la cobertura visual integral. |

**Dictamen técnico consolidado · BLOQUEADO POR FALTA DE EVIDENCIA.** QG-CR-01 deja de justificar rechazo para este mantenimiento. La certificación conjunta de la revisión, QG-CI-02 y los pendientes de acreditación RNF-09 y RNF-10 conservan su obligatoriedad y sus límites. Los resultados locales dirigidos y la evidencia de V2 delimitan qué partes están acreditadas. La fase de corrección y reevaluación queda cerrada con los pendientes registrados. [Matriz de reevaluación](MATRIZ_CONTROL_CALIDAD.md#reevaluación-f13-b).

**Recomendación técnica.** Mantener pendiente la autorización de entrega integral hasta completar las verificaciones obligatorias y documentar las decisiones operativas y de riesgo.

APROBACIÓN HUMANA: PENDIENTE.

| Campo | Registro de la autoridad para F13-B |
| --- | --- |
| Responsable | ______________________________ |
| Fecha | ______________________________ |
| Decisión | ______________________________ |
| Firma | ______________________________ |
| Observaciones | ______________________________ |

## Cierre documental de certificación remota F15

**Revisión certificada** `652828a58ecb65ae5a972205dad1b18832dbe939`, árbol `9b9c3a662d231a5408ce4634a5da9052cc51ec58`. La ejecución `46386192113` acreditó 14/14 jobs y 14/14 controles de integración, incluida estabilidad de 30 minutos. QG-FU-01 y QG-CI-02 quedan **APROBADOS** en esta revisión. QG-CR-01 conserva la corrección de F13-B, corroborada por las suites web y CRM y por los verificadores integrados que consumen el endpoint. [GitHub Actions](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113) · [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md)

| Evaluación | Dictamen vigente y fundamento |
| --- | --- |
| Gate automatizado | **APROBADO**. Estabilidad de 1.800.005 ms, 1.080 HTTP 200, cero errores y p95 30 ms. Latencia de 12 ventas hasta el Dashboard con p95 1.921 ms y snapshot recuperado tras reconexión. Producción 11/11 con cero hallazgos en la consulta de CI. |
| RNF-09 | **PARCIAL**. QG-OP-01 y QG-OP-02 acreditados en los escenarios medidos sobre la candidata pública. QG-OP-03 requiere evidencias de retención efectiva y restauración coordinada con RPO/RTO. QG-OP-04 requiere aprobación formal de objetivos. |
| RNF-10 | **PARCIAL**. QG-FU-02 conserva la equivalencia funcional observada de F12 y el cambio contractual intencional de CRM. QG-VI-01 sigue bloqueado para el alcance visual integral: faltan tamaños, dispositivos, estados y escenas transitorias con condiciones controladas. |
| Calidad técnica del producto | **BLOQUEADO POR FALTA DE EVIDENCIA**. Se resuelven F15-01 y F15-02 para el SHA certificado. QG-OP-03, QG-OP-04 y QG-VI-01 siguen abiertos. La carrera de Pick & Pack y los avisos de desarrollo siguen registrados. |
| Autorización de entrega del producto | **PENDIENTE**. QG-AU-01 requiere decisión firmada del responsable y tratamiento de riesgos. La autorización para distribuir el cierre documental tiene ese alcance específico. |

[Matriz de calidad](MATRIZ_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) · [Defectos y riesgos](pruebas/REGISTRO_DEFECTOS.md) · [Hallazgos F15 actualizados](AUDITORIA_FINAL.md#cierre-documental-de-certificación-remota-f15)
