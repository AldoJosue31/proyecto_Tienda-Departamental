# Matriz de control de calidad · Fase 13

El [cierre remoto F15](#cierre-documental-de-certificación-remota-f15) registra la evaluación vigente de la candidata pública. Los cortes F13 y F13-B conservan los resultados de sus revisiones.

**Identificadores de revisión.** V2 `8495031c2620f4800839f443d1347218b335cce1` (árbol `6d4c2eae538c98ee1b4f11719f6ba322d2621b71`). CI13 `ee851df7133d7c717ac5b74aa93757553e9f910c` (árbol `6fc58e31adfd311cff1384549c1b6476169c1fad`). Los resultados V2 se aplican a los mismos insumos conservados en CI13. El [expediente](evidencias/f13/README.md) relaciona los SHA con las comprobaciones y el [acta](ACTA_CONTROL_CALIDAD.md) resuelve el dictamen.

| ID | Requisito | Criterio | Obligatorio | Tipo | Comando o procedimiento | Evidencia | SHA | Resultado | Limitación | Responsable | Decisión |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| QG-MD-01 | AC-01/02, RF-10/13/14 | PIM, PSM, metamodelos, semántica e IDs válidos | Sí | Automática local | `npm run mdd:validate` y oráculos de `mdd:test` | [F13](evidencias/f13/gate-local.json) | CI13 | APROBADO | La completitud de PSM se exige en MD-02 | MDD | Conservar |
| QG-MD-02 | AC-01/02 | M2M y M2T reproducen los siete artefactos versionados. Deriva y edición manual detectables | Sí | Automática local | `mdd:check`, `mdd:transform`, `mdd:generate`, cotejo Git y `mdd:check` | [Huellas](evidencias/f13/gate-local.json) | CI13 | APROBADO | Determinismo en el alcance de entradas y entornos probados | MDD | Bloquear ante diferencia |
| QG-MD-03 | AC-01/02/04 | Pruebas y contratos de tipos MDD | Sí | Automática local | `npm run mdd:test` | [F13](evidencias/f13/gate-local.json) | CI13 | APROBADO | Pruebas MDD incluidas en el total histórico de V2 | QA/MDD | Conservar |
| QG-MD-04 | RF-10/13/14, AC-02 | Uso efectivo de artefactos en los tres pilotos | Sí | Integración automática histórica y cotejo documental | Contrastar consumidores, PIL-01/03/05 y oráculos COM/OBS | [F12](evidencias/f12/MATRIZ_DIFERENCIAL.md) · [Mutaciones](MATRIZ_TRAZABILIDAD.md) | V2 | APROBADO | Mutaciones dirigidas de F05–F07 referenciadas | QA/MDD | Mantener pilotos |
| QG-CO-01 | AC-04/07/08 | Lint, tipos y build en once paquetes | Sí | Automática histórica y lint dirigido local | `npm run lint`, `npm run typecheck`, `npm run build` por paquete | [F12](evidencias/f12/suites.json) · [F13](evidencias/f13/README.md) | V2 / CI13 | APROBADO | Build web reconfirmado en F12. F13 cubre el nuevo script por separado | CI/QA | Conservar jobs |
| QG-CO-02 | AC-04/07/08 | Pruebas unitarias, caracterización y contratos | Sí | Automática histórica | `npm test` por paquete, Vitest y Node | [481/481](evidencias/f12/suites.json) · [F11](evidencias/f11/README.md) | V2 | APROBADO | Alcance de los oráculos de la suite | QA | Reusar |
| QG-FU-01 | RNF-01/02/03/04/05, AC-07 | Integración, autorización, persistencia y Playwright del protocolo V2 | Sí | Automática en stack aislado histórico | Certificar con `--skip-stability` según F12 | [13/13](evidencias/f12/v2/gate.json) | V2 | APROBADO | Estabilidad y CI remoto tienen controles propios | QA de integración | Reusar |
| QG-FU-02 | RNF-10, AC-09 | Equivalencia funcional observada de V2 y mantenimiento trazado | Sí | Automática histórica y revisión | COM-01–06, OBS-01 y REF-01 | [Diferencial](evidencias/f12/diferencial.json) · [Matriz F12](evidencias/f12/MATRIZ_DIFERENCIAL.md) | V2 | APROBADO | 233 valores V1/V2. Reintento USR-01 conservado | QA | Válido en la selección |
| QG-CR-01 | RF-16, RNF-03 | Exigir `Idempotency-Key` en creación de campañas | Sí | Contrato negativo histórico y revisión | CT-F09-SEG-02 con doble, revisar contrato y frontera HTTP | [V2](evidencias/f12/v2/crm-f09-diagnostic.log) · [Contrato](../arquitectura.md#fase-12-campañas-y-notification) | V2 | FALLIDO | Reproduce entrada a la transacción sin efectos reales | CRM/QA | Bloquea dictamen favorable |
| QG-PP-01 | RF-14, RNF-01/03 | Guardia de versión y recorrido Pick & Pack sincronizado | Sí | Integración histórica y revisión | Diagnóstico 409, PP-06 y COM-04 | [F05](evidencias/f05/DIAGNOSTICO_HTTP_409.md) · [F12](evidencias/f12/MATRIZ_DIFERENCIAL.md) | V2 | APROBADO | La ventana de interacción simultánea sigue abierta | Web/Logistics | Tratar riesgo de interfaz por separado |
| QG-SE-01 | RNF-02/08 | Rechazar hallazgos altos o críticos en los once grafos de producción | Sí | Automática local y configurada en CI | `node scripts/audit-release-dependencies.mjs` | [11/11](evidencias/f13/seguridad.json) | CI13 | APROBADO | Consulta fechada, sujeta a nueva información de advisories | Seguridad/CI | Renovar por ejecución |
| QG-SE-02 | RNF-08 | Registrar avisos de desarrollo y evaluar exposición | Seguimiento | Automática local y revisión | `npm audit --include=dev --json` en raíz, cotejo con producción | [F13](evidencias/f13/seguridad.json) | CI13 | FALLIDO | Comando 1 con 10 hallazgos en el grafo completo web | Seguridad | Tratar en mantenimiento, ajeno al umbral de producción |
| QG-SE-03 | RNF-02/08, AC-11 | Permisos conservados, evidencia F13 sanitizada y exclusión de credenciales | Sí | Revisión de configuración y evidencia | Cotejo de jobs, revisión de archivos y búsqueda de patrones | [F13](evidencias/f13/README.md) | CI13 | APROBADO | Alcance de las nuevas evidencias y configuración revisada | Seguridad/QA | Conservar la lista de reportes permitidos |
| QG-CI-01 | AC-04/07/10/11 | Job MDD y agregación correctamente configurados. Fallos y omisiones impiden éxito | Sí | Automática local | `actionlint`; fixtures de MDD y Bash con estados simulados | [F13](evidencias/f13/gate-local.json) | CI13 | APROBADO | Simulación de estados y validación local de configuración | CI | Conservar definición del gate |
| QG-CI-02 | AC-07/10, RNF-09 | GitHub Actions completo del candidato, con estabilidad y reportes aplicables | Sí para CI remoto | Automática remota | `Application checks` con cuatro jobs exitosos y SHA de la ejecución | [Configuración](../../.github/workflows/ci.yml) | CI13 | NO EJECUTADO | F12 fue local y excluyó estabilidad | CI | Pendiente de ejecución autorizada |
| QG-OP-01 | RNF-09 | Medición reproducible de latencia | Sí para acreditar RNF-09 | Automática histórica | 12 ventas, HTTP a dashboard y reconexión | [1.112 ms](evidencias/f12/v2/verification-inventory-browser-latency.json) | V2 | APROBADO | Resultado del escenario frente a la meta propuesta de 3.000 ms | QA operativo | Conservar medición |
| QG-OP-02 | RNF-09 | Disponibilidad V2 en el ensayo de 30 min | Sí para acreditar RNF-09 | Automática | `node scripts/verify-stability.mjs` sobre stack aislado | [F01](evidencias/v0/README.md#certificación-de-integración) · [Protocolo](ACTA_CONTROL_CALIDAD.md#rnf-09--rendimiento-retención-y-recuperación) | V2 | NO EJECUTADO | F01 corresponde a V0 | QA operativo | Pendiente de campaña |
| QG-OP-03 | RNF-09 | Retención temporal y restauración coordinada | Sí para acreditar RNF-09 | Revisión y campaña aislada | Controlar reloj y corte; medir retención, RPO y RTO con dataset sintético | [Objetivos](ARQUITECTURA_MDD.md#rnf-09--objetivos-propuestos-sujetos-a-aprobación) · [Acta](ACTA_CONTROL_CALIDAD.md) | V2 | BLOQUEADO | Faltan metas formalizadas y campaña coordinada | Custodia/QA operativo | Mantener parcial |
| QG-OP-04 | RNF-09 | Objetivos de servicio formalizados | Sí para acreditar RNF-09 | Humana | Aprobar alcance, ventana y objetivos | [Propuesta](ARQUITECTURA_MDD.md#rnf-09--objetivos-propuestos-sujetos-a-aprobación) | V2 | PENDIENTE DE APROBACIÓN HUMANA | Sin decisión registrada | Responsable operativo | Pendiente |
| QG-VI-01 | RNF-07/10, AC-09 | Equivalencia visual integral | Sí para acreditar RNF-10 | Revisión y navegador | Cotejar 10 parejas, ampliar combinaciones con reloj y estados controlados | [Acta](ACTA_CONTROL_CALIDAD.md#regresión-y-rnf-10) · [Diferencias](evidencias/f12/visual.json) | V2 | BLOQUEADO | Selección de escritorio con cinco pares idénticos y diferencias caracterizadas. Cobertura integral pendiente | QA de interfaz | Mantener parcial |
| QG-DO-01 | AC-03/05/10/11 | Trazabilidad, prompt, agente, defectos, regresión y limitaciones por SHA | Sí | Documental | Cotejo de árboles, oráculos y reportes | [Expediente](evidencias/f13/README.md) · [Prompts](PROMPTS.md#p-mdd-13--quality-gate-y-acta) | CI13 / V2 | APROBADO | Un agente principal, sin delegación | QA | Conservar historial |
| QG-NA-01 | AC-01/02 | Ejecutar generadores sobre V0 | Fuera del alcance | Documental | Consultar inventario de V0 | [GEN-01](evidencias/f12/MATRIZ_DIFERENCIAL.md) | `fc297e3c514cd2f0134bfc637f2a018aa6565f75` | NO APLICABLE | V0 carece de la infraestructura MDD | MDD | Mantener como referencia histórica |
| QG-AU-01 | AC-10 | Autorizar entrega y decidir riesgos abiertos | Sí para liberar | Humana | Firmar acta después de resolver el dictamen y revisar evidencia | [Acta](ACTA_CONTROL_CALIDAD.md#dictamen-y-autorización) | CI13 / V2 | PENDIENTE DE APROBACIÓN HUMANA | Decisión reservada al responsable | Responsable de entrega | Pendiente |

## Reevaluación F13-B

**Mantenimiento B13** `ffd26879e973895bc480cbf255905131827c5b8a`, árbol `9f3432e4aaa6d5d5f1d1677ee6aa8ea02c0efb42`. V2 y CI13 mantienen su identidad histórica. Esta sección se lee con los requisitos, obligatoriedad, procedimientos y responsables de la matriz F13. Los criterios restantes conservan su alcance tras el cotejo de insumos. [Identidades y evidencia](evidencias/f13/cierre-13b/README.md).

| ID original | Obligatorio | Verificación actual y revisión | Resultado F13-B | Limitación y decisión |
| --- | --- | --- | --- | --- |
| QG-MD-01 a QG-MD-03 | Sí | Secuencia MDD completa en B13 | APROBADO | 91/91 y siete huellas. Ejecución en entorno del job MDD. |
| QG-MD-04 | Sí | Identidad de consumidores y artefactos B13, oráculos de integración V2 | APROBADO | Conserva M-01, M-03 y M-05 en el alcance histórico. |
| QG-CO-01 y QG-CO-02 | Sí | CRM y web en B13. Paquetes restantes por identidad con V2 | APROBADO | Firmes en sus respectivos alcances. |
| QG-CR-01 | Sí | `CT-F09-SEG-02` antes/después. Vitest obligatorio de CRM y web. HTTP y PostgreSQL aislados en B13 | APROBADO | Cero transacciones para rechazos. Reintento 202 sin duplicados y conflicto 409. Cerrar defecto en B13. [Ejecuciones](evidencias/f13/cierre-13b/controles-locales.json) · [PostgreSQL](evidencias/f13/cierre-13b/postgres.json) |
| QG-FU-01 | Sí | Certificación histórica V2 y ensayo dirigido B13 | BLOQUEADO | Los pasos integrados que consumen el endpoint modificado requieren ejecución en la revisión nueva para acreditar la certificación completa. |
| QG-PP-01 | Sí | Guardia y recorrido histórico, insumos conservados en B13 | APROBADO | Ventana de concurrencia abierta. Tratar como riesgo residual de interfaz. |
| QG-SE-01 | Sí | Auditoría de producción de once locks en B13 | APROBADO | 11/11 sin hallazgos en la consulta. [Seguridad](evidencias/f13/cierre-13b/seguridad.json) |
| QG-SE-02 | Seguimiento | Grafo web con desarrollo en B13 | FALLIDO | Un hallazgo alto y nueve moderados. Mantener seguimiento separado del umbral de producción. |
| QG-CI-01 | Sí | Workflow idéntico a CI13 y casos estándar comprobados localmente en B13 | APROBADO | Jobs `web` y `services` cubren el defecto. El agregador conserva su regla. |
| QG-CI-02 | Sí para CI remoto | `Application checks` de B13 | NO EJECUTADO | Queda pendiente la evidencia remota, incluida estabilidad. |
| QG-OP-01 | Sí para acreditar RNF-09 | Serie de latencia de V2 y comparación de insumos | APROBADO | Referencia válida en su escenario medido. |
| QG-OP-02 | Sí para acreditar RNF-09 | Estabilidad de 30 minutos para el mantenimiento | NO EJECUTADO | F01 y F12 conservan sus alcances históricos. |
| QG-OP-03 y QG-OP-04 | Sí para acreditar RNF-09 | Retención, recuperación coordinada y metas | BLOQUEADO / PENDIENTE DE APROBACIÓN HUMANA | Mantener RNF-09 parcial. |
| QG-FU-02 y QG-VI-01 | Sí para su alcance / para acreditar RNF-10 | Diferencial histórico V2 y cambio contractual dirigido B13 | APROBADO en selección / BLOQUEADO para cobertura integral | Mantener RNF-10 parcial. |
| QG-DO-01 | Sí | Registro de revisiones, ejecuciones, prompt y limitaciones en B13 | APROBADO | Expediente local verificable. |
| QG-AU-01 | Sí para liberar | Decisión de entrega de B13 | PENDIENTE DE APROBACIÓN HUMANA | Dictamen consolidado **BLOQUEADO POR FALTA DE EVIDENCIA**. [Acta](ACTA_CONTROL_CALIDAD.md#reevaluación-f13-b) |

## Cierre documental de certificación remota F15

**Candidata pública** `652828a58ecb65ae5a972205dad1b18832dbe939`, árbol `9b9c3a662d231a5408ce4634a5da9052cc51ec58`. Los siguientes resultados actualizan el alcance aplicable en la rama pública. Las filas históricas conservan la revisión evaluada. [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md)

| Control original | Resultado vigente | Evidencia y límite |
| --- | --- | --- |
| QG-MD-01 a QG-MD-03 | APROBADO | Job MDD, regeneración, deriva y 91/91 casos también ejecutados por web. |
| QG-CO-01 y QG-CO-02 | APROBADO | Lint, tipos, build y 495/495 casos de los once paquetes en CI. El job MDD repite 91 de web. |
| QG-CR-01 | APROBADO | Suites de web y CRM y flujos de CRM del gate aprobados. Se conserva la verificación dirigida con persistencia de F13-B. |
| QG-FU-01 | APROBADO | Gate integrado del SHA, 14/14 pasos y 15/15 Playwright. F15-01 resuelto para la entrega pública. |
| QG-CI-02 | APROBADO | 14/14 jobs, incluido Quality Gate. F15-02 resuelto para la entrega pública. |
| QG-SE-01 y QG-SE-03 | APROBADO | Producción 11/11, cero hallazgos en la consulta, y revisión de privacidad del material nuevo. |
| QG-SE-02 | SEGUIMIENTO | Se conserva la consulta histórica de F13-B (uno alto y nueve moderados en el grafo web con desarrollo). La auditoría remota de producción no actualiza ese recuento. |
| QG-PP-01 | APROBADO en el escenario | La guardia y el recorrido integrados aprobaron. Continúa la ventana interactiva de Pick & Pack. |
| QG-OP-01 | APROBADO en el escenario | 12 ventas hasta el saldo visible, p95 1.921 ms ante meta propuesta de 3.000 ms y reconexión comprobada. |
| QG-OP-02 | APROBADO para la candidata pública | 30 min y 5 ms, 1.080 HTTP 200, cero errores y p95 30 ms en lecturas. La serie corresponde a este SHA y entorno. |
| QG-OP-03 | BLOQUEADO | RNF-09 parcial. Retención efectiva y RPO/RTO coordinado pendientes. |
| QG-OP-04 | PENDIENTE DE APROBACIÓN HUMANA | RNF-09 parcial. Aprobación de objetivos, alcance y ventana pendientes. |
| QG-FU-02 y QG-VI-01 | APROBADO en la selección histórica / BLOQUEADO en cobertura integral | RNF-10 parcial. El CI actual cubre sus flujos configurados. Sigue pendiente la comparación visual completa entre revisiones. |
| QG-DO-01 | APROBADO | Expediente por SHA, huellas, resultados y saneamiento documentados. |
| QG-AU-01 | PENDIENTE DE APROBACIÓN HUMANA | Dictamen técnico **BLOQUEADO POR FALTA DE EVIDENCIA** por las obligaciones operativas y visuales abiertas. |

[Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15)
