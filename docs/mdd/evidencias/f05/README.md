# Evidencia y reproducción · Fase 05

[Diagnóstico del 409](DIAGNOSTICO_HTTP_409.md) · [Resultados de comparación y mutación](resultado.json) · [Comandos y códigos de salida](logs/verificaciones.log)

## Compose aislado

La línea base se probó en un worktree separado de `fc297e3`. Web y Logistics se compilaron desde ese árbol. Docker fijó por ID diez imágenes locales de los servicios de soporte. Se usaron 24 contenedores, 22 redes y 11 volúmenes del proyecto `mdd-f05-pick-pack`. El expediente registra los IDs de las imágenes ensayadas, los puertos y el cotejo del proyecto principal antes y después. Se retiraron los recursos desechables mediante `down --volumes` del proyecto de F05.

Para reproducir en Windows con Docker Compose, desde la raíz Git establecer `$repo` a su ruta absoluta, `$sandbox` a un directorio temporal nuevo y `$repro` a `$repo/docs/mdd/evidencias/f05/reproduccion`. Las imágenes de soporte `web-<servicio>:latest` deben estar disponibles localmente. Usar las dependencias de los locks y Chromium de la versión Playwright del repositorio.

```powershell
git worktree add --detach "$sandbox/v0" fc297e3
Set-Location "$sandbox/v0"
npm.cmd ci
node "$repro/setup-isolated.mjs"
$compose = @('-p','mdd-f05-pick-pack','--env-file','.env.mdd-f05',
  '-f','compose.yaml','-f','compose.university.yaml','-f','../compose-f05.yaml')
docker compose @compose config --quiet
docker compose @compose build aplicacion-web servicio-logistica
docker compose @compose up --no-build --pull never --wait --wait-timeout 160
node "$repro/prepare-fixture.mjs"
node "$repro/instrument-v0.mjs"
node node_modules/@playwright/test/cli.js test --config playwright.original-f05.config.ts --grep 'registers|buys online|physical ticket|advances Pendiente'
node "$repro/trace-409.mjs"
```

El fallo original da código 1. La instrumentación conserva sus acciones y añade la traza de peticiones. El preparador guarda solo datos sintéticos y la evidencia versionada usa alias. Los puertos están ligados al loopback de la computadora, 33005 para web, 38005 para Gateway y 38000 para Mailpit. El preflight comprueba los puertos, el prefijo 10.247 y la ausencia de recursos de una corrida previa. Los scripts locales generan sus propios secretos y credenciales.

## Antes, después y mutación

1. Con V0 activa, ejecutar desde `$repo` `node node_modules/@playwright/test/cli.js test --config playwright.mdd-pick-pack.config.ts --grep-invert 'demostración HTTP'`. Fijar `MDD_F05_FIXTURE_DIR` a `$sandbox/v0` y `MDD_F05_REPORT_DIR` a un directorio temporal existente para esa corrida. El registro histórico prepara la cuenta confirmada y el artículo sintético. Usar un directorio de informes distinto en cada corrida.
2. Construir la imagen candidata con `docker build --tag mdd-f05-pick-pack-logistics:candidate services/logistics-service` desde `$repo`. En el stack aislado, añadir un overlay al final de `$compose` con el campo `services.servicio-logistica.image` apuntando a esa imagen y ejecutar `docker compose @compose up --no-deps --no-build --pull never --wait servicio-logistica`. Ejecutar otra vez el comando anterior de Playwright. Comparar `journey.json` y `guards.json`.
3. Desde `$sandbox` ejecutar `node "$repro/mutate-m01.mjs" "$repo"`. Compilar `mutation/services/logistics-service` como `mdd-f05-pick-pack-logistics:mutated`. Ejecutar el mismo test de mutación con `--grep 'demostración HTTP'` en la imagen canónica y después en la mutada. Fijar `MDD_F05_MUTATION` a `canonical` o `mutated` según la imagen activa y cambiar solo la imagen de Logistics mediante el overlay anterior.
4. En el repositorio ejecutar `npm run mdd:check`. En la copia V0, ejecutar `docker compose @compose down --volumes` usando el mismo proyecto y overlays de la corrida. Cotejar los IDs y estados de los contenedores principales y retirar la copia temporal.

La suite compara estados, versiones, hitos, historial, rol, códigos, mensajes y marcas de publicación confirmada. El informe excluye UUID operativos, timestamps y credenciales. Las pruebas de Logistics con dobles se registran independientemente de estas ejecuciones.
