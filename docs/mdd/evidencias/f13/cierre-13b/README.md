# Evidencias de cierre · F13-B

29 de noviembre de 2026, Ciudad de México. Corrección independiente de mantenimiento en `maintenance/mdd-fase-13b-crm`, realizada por el agente principal Codex. [Encargo literal](prompt-recibido.md) · [Acta](../../../ACTA_CONTROL_CALIDAD.md#reevaluación-f13-b).

| Punto | SHA | Árbol Git |
| --- | --- | --- |
| V2 histórica | `8495031c2620f4800839f443d1347218b335cce1` | `6d4c2eae538c98ee1b4f11719f6ba322d2621b71` |
| Base F13 | `2916b7aee9354051c53a0a03a07efbd737a5e6b1` | `a3024ad7a8eca120253f9af84188d4df07a85f6f` |
| Corrección funcional | `aa2de15d75a7217076efcf6e0657432103e4d8c6` | `0e1972eb6f2403e0d2a8e0319d2d77a24e86a0b0` |
| Mantenimiento verificado con regresiones | `ffd26879e973895bc480cbf255905131827c5b8a` | `9f3432e4aaa6d5d5f1d1677ee6aa8ea02c0efb42` |

## Contrato y causa

`POST /campaigns` exige rol `ADMIN` y `Idempotency-Key`. `POST /api/crm/campaigns` es la entrada web de esa operación. La lectura de campaña `GET` carece de esa exigencia. La UI ya conserva la misma clave explícita para un reintento con el mismo cuerpo. El BFF y CRM usaban `trim()` seguido de un UUID nuevo ante ausencia o vacío. Por eso la llamada atravesaba la validación de longitud y abría la transacción. Una operación lógica repetida sin clave podía tratarse como una operación nueva. La deduplicación por actor y clave y el conflicto por código de cupón tienen sus oráculos propios. [Contrato](../../../../arquitectura.md#fase-12-campañas-y-notification) · [Diagnóstico F09](../../f09/logs/crm-key.log) · [Diagnóstico F12](../../f12/v2/crm-f09-diagnostic.log).

| Entrada | Comportamiento del mantenimiento |
| --- | --- |
| Clave ausente, vacía o solo espacios | HTTP 400 `IDEMPOTENCY_KEY_REQUIRED`, mensaje «El encabezado Idempotency-Key es obligatorio» en ambas fronteras. El BFF detiene el reenvío y el servicio detiene la transacción. La ausencia carecía de una respuesta de error previa en CRM. Se aplicó la convención ya usada en Orders. |
| Clave mayor a 200 caracteres tras `trim()` | Se conserva en CRM HTTP 400 `VALIDATION_ERROR` y «Idempotency-Key no puede exceder 200 caracteres». El BFF conserva la traducción preexistente a HTTP 400 `CAMPAIGN_UNAVAILABLE`. |
| Clave válida | Se conserva el recorte, el límite inclusivo de 200, HTTP 202 y el contrato de respuesta. Repetir payload con el mismo actor y clave devuelve la misma campaña. Cambiar el payload con esa clave conserva HTTP 409 `IDEMPOTENCY_KEY_REUSED` en CRM. |
| Sin sesión o con otro rol | Se conserva la autorización y su precedencia sobre la validación de la clave. |

[Servicio](../../../../../services/crm-service/src/crm/crm.service.ts) · [BFF](../../../../../src/app/api/crm/campaigns/route.ts) · [Control de autorización de CRM](../../../../../services/crm-service/src/crm/crm.controller.ts).

## Pruebas antes, después y detección de reaparición

En una copia física de la revisión base se instaló con el lockfile de CRM y se copió literalmente [el reproductor de F09](../../f09/reproduccion-crm-key.test.ts.txt) a `services/crm-service/test/f09-campaign-key.repro.test.ts`. El mismo archivo de prueba, verificado por SHA-256, se ejecutó en la corrección funcional y se retiró después. La clave explícita alcanzó el doble en ambos casos. Con clave ausente, antes hubo una llamada y salida 1. Después hubo cero llamadas y salida 0. [Ejecuciones](controles-locales.json).

```sh
# Desde services/crm-service de un worktree temporal.
npm ci --offline --no-audit --no-fund
node node_modules/vitest/vitest.mjs run test/f09-campaign-key.repro.test.ts --reporter=verbose
npm test -- test/campaign-idempotency-key.test.ts
npm test
npm run lint
npm run typecheck
npm run build
```

Las nuevas pruebas corresponden a seis casos de servicio y ocho de BFF. La suite CRM pasó 25/25. El contrato web dirigido pasó 13/13, contando cinco oráculos existentes de campañas y notificaciones. La suite web estándar pasó 234 Vitest y 9 pruebas de Node. Lint dirigido de web, lint de CRM, comprobación de tipos y builds de web y CRM devolvieron 0. En el worktree desechable se recuperó, por turno, el blob anterior del servicio y el del BFF. Los tres casos de omisión o vacío fallaron en cada suite y ambos procesos devolvieron 1. Se restauraron los blobs de mantenimiento byte a byte. [Ejecuciones](controles-locales.json).

```sh
# Desde la raíz del worktree verificado.
npm ci --offline --no-audit --no-fund
npx --no-install vitest run tests/crm-campaign-route.test.ts tests/phase-twelve-notifications.test.ts
npm run lint -- src/app/api/crm/campaigns/route.ts tests/crm-campaign-route.test.ts
npm run typecheck
npm test
npm run build
```

El CI original ya ejecuta `npm test` en `web` y en la celda CRM de `services`. Las dos suites están dentro de los patrones de Vitest de esos jobs. Su fallo se propaga al agregador por `needs`. El workflow se cotejó byte a byte con F13. El primer ensayo local de MDD verificó las salidas y luego devolvió 1 porque el inventario auxiliar de Git señaló los directorios ignorados de la compilación y la instalación de CRM. Se apartaron solo esos directorios de prueba en el worktree temporal para reproducir el entorno del job `mdd`, que instala únicamente las dependencias raíz. `node scripts/check-mdd-quality.mjs` aprobó los cinco comandos, incluidos `mdd:check` y `mdd:test` (91/91), y el cotejo de las siete huellas. [Quality Gate](../../../QUALITY_GATE.md) · [Ejecuciones](controles-locales.json).

## HTTP y PostgreSQL aislados

El [reproductor](reproducir-postgres.cjs) requiere un worktree temporal bajo el directorio temporal del sistema con nombre `mdd-f13b-crm-*`, CRM compilado desde sus locks y la imagen local `postgres:16-alpine`. Desde la raíz del repositorio ejecutar `node docs/mdd/evidencias/f13/cierre-13b/reproducir-postgres.cjs <worktree>`. El guion crea un PostgreSQL con datos en memoria y puerto de loopback asignado por Docker. El contenedor se elimina por ID tras cotejar la etiqueta de propiedad. Usa migraciones reales, Nest HTTP, guards, servicio y transacciones de PostgreSQL. El estado de identidad y directorio proviene de fixtures. BFF y Gateway se cubren, respectivamente, por las pruebas de contrato y las evidencias históricas aplicables. El ensayo mantiene el outbox sin publicar.

Siete rechazos dejaron cero llamadas a transacción, campañas, destinatarios, filas de outbox y despachos. Una clave válida de 200 caracteres dio 202, con una campaña, un destinatario y un evento de outbox pendiente. El reintento devolvió 202 con el mismo objeto y los mismos conteos. El cambio de payload devolvió 409 sin filas adicionales. Hubo cero despachos. [Resultados PostgreSQL](postgres.json).

## Aplicabilidad y límites

La base F13 y la revisión verificada difieren solo en las dos fronteras de creación de campaña y sus dos pruebas. Se conservan lockfiles, CI, scripts de certificación, modelos, migraciones, consumidores y oráculos restantes. F12 sigue respaldando los recorridos ajenos a CRM, el diferencial histórico y el uso efectivo de los tres pilotos. Los pasos de certificación que invocan la entrada modificada requieren una ejecución de la revisión nueva para acreditar íntegramente la certificación de release. Los alcances dirigidos de BFF, CRM y PostgreSQL tienen evidencia nueva. [F12](../../f12/README.md) · [Verificación de revisiones](controles-locales.json).

Se repitió `node scripts/audit-release-dependencies.mjs` sobre los once pares de manifiestos y locks en una copia temporal y `npm audit --include=dev --json` en su raíz. Producción aprobó 11/11 con cero hallazgos. El grafo web que incluye desarrollo conservó un hallazgo alto y nueve moderados según la consulta. Docker mantuvo la identidad de los recursos principales. Los reportes se limitaron a resultados, hashes, conteos y configuración de los ensayos. [Seguridad](seguridad.json) · [Entorno](entorno.json).

**QG-CR-01 aprobado para la revisión de mantenimiento. Dictamen consolidado bloqueado por falta de evidencia.** Quedan pendientes certificación completa de la revisión de mantenimiento, ejecución remota, estabilidad, retención y recuperación coordinada de RNF-09, aprobación de metas y cobertura visual integral de RNF-10. Pick & Pack sigue como riesgo interactivo. La auditoría de desarrollo conserva su tratamiento de seguimiento. La aprobación humana permanece pendiente. [Matriz de reevaluación](../../../MATRIZ_CONTROL_CALIDAD.md#reevaluación-f13-b).
