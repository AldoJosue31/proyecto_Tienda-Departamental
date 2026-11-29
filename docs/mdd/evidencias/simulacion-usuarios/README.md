# Evidencias de simulación · Fase 10

[Informe y matriz](../../pruebas/SIMULACION_USUARIOS.md) · [Prompts utilizados](prompts-perfiles.md) · [Encargo principal](prompt-recibido.md)

## Reproducción

Desde una copia desechable de `6ef0b35`, conservar finales LF y trasladar los archivos de Playwright F10 y la aserción de cuentas desde la rama F10. Instalar las dependencias de raíz con `npm ci --offline --ignore-scripts --no-audit --no-fund` si la caché es suficiente y disponer de Chromium Playwright. El motor se usó en contexto desktop-linux. Confirmar antes de preparar que el proyecto `departamental-five-phases` no tiene recursos, los puertos están libres y cada red y volumen son propios. La corrida usó prefijo de redes 10.245 y credenciales generadas por `node scripts/setup-integration.mjs`.

```powershell
docker compose -p departamental-five-phases --env-file .env.integration -f compose.yaml -f compose.integration.yaml config --quiet
docker compose -p departamental-five-phases --env-file .env.integration -f compose.yaml -f compose.integration.yaml build
docker compose -p departamental-five-phases --env-file .env.integration -f compose.yaml -f compose.integration.yaml up -d --no-build --pull never --wait --wait-timeout 300
node e2e/f10/prepare-fixture.mjs
node node_modules/playwright/cli.js test --config playwright.f10.config.ts profiles
node node_modules/playwright/cli.js test --config playwright.accounts.config.ts --grep 'customer registers from checkout'
node node_modules/playwright/cli.js test --config playwright.phases-seven.config.ts --grep 'EMPLOYEE records receipts|CUSTOMER bags stay separate'
node node_modules/playwright/cli.js test --config playwright.f10.config.ts cookie-oracle
npm run mdd:check
docker compose -p departamental-five-phases --env-file .env.integration -f compose.yaml -f compose.integration.yaml down --volumes
```

El ejecutor construyó las 12 aplicaciones una a una con el comando Compose `build <servicio>`, observando el espacio libre antes de cada imagen. Los puertos y montajes se verificaron contra el Compose resuelto. Los fixtures se generaron en dos lotes independientes en la campaña. Para sacar capturas auxiliares, fijar `F10_VISUAL_DIR` a un destino desechable. `F10_BROWSER_REPORT` permite fijar ruta explícita del informe. Las suites existentes guardan reportes sanitizados en docs y capturas en .impeccable/review de la copia.

| Comprobación | Código o condición | Evidencia |
| --- | --- | --- |
| Construcción de las 12 imágenes desde V1 | 12 salidas 0 | [Log](f10-build.log) |
| Primer Compose up y reconfirmación | Primer arranque fallido por salud RabbitMQ; reconfirmación salida 0 | [Inicial](f10-up.log) · [Reintento](f10-up-retry.log) · [Montajes e imágenes efectivas](f10-runtime.log) |
| Chromium del oráculo | 0, 5/5 | [Reporte](cookies-chromium.json) |
| Fixture F10 inicial y final | 0 en ambas preparaciones | [Inicial](f10-fixture.log) · [Final](f10-final-fixture.log) |
| Primer ensayo de perfiles | 1, tres casos aprobados y dos fallidos; evidencia de proceso | [Reporte](f10-profiles.json) · [Diagnóstico separado](f10-diagnostico.json) |
| Reconfirmación de perfiles | 0, 5/5 | [Reporte](f10-final-profiles.json) · [Log](f10-final-profiles.log) |
| Alta de cliente, Mailpit y login | 0, 1/1 | [Reporte](verification-accounts-browser.json) · [Log](f10-accounts.log) |
| Inventario e independencia de bolsas | 0, 2/2 | [Reporte](verification-phases-seven-browser.json) · [Log](f10-phase-seven.log) |
| Consulta SQL de reservas de los casos finales | 0, cantidades 2 y 1 en COMMITTED | [Resultados](f10-reservations.json) |
| `npm run mdd:check` | 0 | [Log](mdd-check.log) |
| ESLint dirigido a e2e/f10, e2e/accounts/onboarding.spec.ts, e2e/accounts/session-cookie-assertion.ts y playwright.f10.config.ts | 0 | Verificación local del agente principal sobre el código de prueba. |
| Retirada del Compose y 12 etiquetas propias | 0 en ambas operaciones | [Compose](f10-down.log) · [Etiquetas](f10-image-cleanup.log) · [Cotejo](f10-cleanup.json) |

## Conservación del entorno

Los 24 contenedores, 11 volúmenes y 22 redes principales coincidieron con el preflight. Se retiraron todos los recursos Compose del proyecto aislado y sus 12 etiquetas de aplicación. El espacio libre registrado en C: fue 37,92 GB al inicio, 34,61 GB durante la campaña y 34,34 GB en el cotejo Docker. La revisión automática bloqueó el borrado recursivo de `C:\Users\Aldo\AppData\Local\Temp\mdd-f10-9765b501`. Se retiraron individualmente `.env.integration`, `.env.phase-seven-fixture` y el log diagnóstico crudo de esa copia. La carpeta temporal restante se conserva fuera de Git. También se retiró el marcador local generado por el control de cookies en `.codex-test-results/f10/.last-run.json`.

Las 13 capturas muestran interfaces de perfiles y datos sintéticos. El expediente excluye URLs de desafíos, cookies, tokens, archivos de configuración privados, trazas crudas y vídeos. El resultado de cada perfil y la transferencia de evidencia a los casos F09 figuran en el [informe](../../pruebas/SIMULACION_USUARIOS.md).
