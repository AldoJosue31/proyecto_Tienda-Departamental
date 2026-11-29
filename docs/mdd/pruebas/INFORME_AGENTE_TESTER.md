# Informe del agente tester · Fase 09

## Delegación ejecutada

El agente principal delegó una revisión independiente a **/root/tester**, identificador de ejecución **01a22920-3af7-7181-b2d5-9534ad7d4fd8**, verificado en el registro de actividad real de Codex. El agente heredó la configuración del principal. El modelo y esfuerzo concretos no se expusieron en el registro y se dejan sin atribuir. Objetivo: priorizar y diseñar casos de Auth, CRM y Notification, ejecutar suites, documentar brechas y reportar hallazgos. [Prompt delegado literal](../evidencias/f09/prompt-delegado.md) · [Registro de trabajo](../evidencias/f09/agente-tester.md)

## Herramientas, alcance y resultados

Usó herramientas de colaboración, Git, PowerShell, rg, npm, Vitest y Node en el repositorio local. Revisó AGENTS, requisitos de auditoría, PIM de tres pilotos, arquitectura, guías de cuentas, historial de V0/V1, pruebas locales, contratos y rutas/casos señalados en su registro. Las suites enumeran cada archivo probado.

| Suite del agente | Casos | Salida | Evidencia |
| --- | ---: | ---: | --- |
| Auth | 36/36 | 0 | [Log](../evidencias/f09/agente/auth-vitest.log) |
| CRM | 19/19 | 0 | [Log](../evidencias/f09/agente/crm-vitest.log) |
| Notification | 24/24 | 0 | [Log](../evidencias/f09/agente/notification-vitest.log) |

El subagente diseñó 11 propuestas. A-AUTH-01–06 cubren registro, desafío, estados, sesión, invitación y acceso. A-CRM-01–02 cubren corte y campañas. A-NOT-01–02 cubren reglas de entrega y fallos. A-SEC-01 cubre presencia y protección de ambas cookies. Su registro contiene entradas, técnicas, oráculos, casos y resultados individuales. Entre las prioridades quedaron la prueba de ausencia de escritura con credencial incorrecta, los bordes exactos del corte CRM, el requisito de clave en campaña y la comprobación de cookies.

## Revisión del agente principal

- Se verificaron el identificador, el encargo literal, la revisión de ejecución, el inventario y las salidas. Las tres suites del agente usaron dependencias preinstaladas con discrepancias frente a los lockfiles. El principal reinstaló desde lockfiles solo en una copia temporal y reconfirmó el mismo 79/79. El total de campaña contabiliza una sola vez esos 79 casos. [Comandos](../evidencias/f09/ejecuciones.json)
- Se confirmó F09-QA-A01 revisando la expresión y los tres resultados reportados. El defecto afecta el oráculo de Playwright. El comportamiento de las cookies exige el recorrido real pendiente. [Defecto](REGISTRO_DEFECTOS.md#f09-qa-a01)
- Se amplió la observación de CRM con un reproductor del servicio que confirmó la entrada a transacción sin clave. El principal registró F09-CRM-01 con el oráculo documental y un control positivo. [Defecto](REGISTRO_DEFECTOS.md#f09-crm-01)
- El alcance de cobertura local se contrastó con los logs y los escenarios históricos. Se conservaron como pendientes los casos que necesitan navegador, PostgreSQL, broker o proveedor real. [Catálogo](CATALOGO_CASOS_PRUEBA.md)
