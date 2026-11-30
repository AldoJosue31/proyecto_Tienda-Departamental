# Reproducción y resultados · Fase 06

[Informe del piloto](../../PILOTO_M03_INVENTORY.md) · [Resultados sanitizados](resultado.json) · [Registro de comandos](logs/verificaciones.log)

## Compose y caracterización

Los scripts usan el Compose versionado de `e5b6e2b` en un worktree desechable. Se reconstruye Inventory original y se usa una imagen local de Auth fijada por ID. Los servicios de la prueba exponen solo dos puertos en loopback, 38601 para Auth y 38603 para Inventory. Las dos bases y RabbitMQ usan tres volúmenes propios. Se genera un archivo de secretos sintéticos separado. El barrido se fija a 300 segundos en la prueba para observar la expiración en el camino de commit. El recorrido conserva el TTL de reservas del servicio.

En PowerShell, desde la raíz Git, fijar `$repo` a la ruta del repositorio y `$sandbox` a un directorio temporal nuevo con nombre `mdd-f06-*`. Fijar `$scripts` con `Join-Path $repo 'docs/mdd/evidencias/f06/reproduccion'`. Para ejecutar, disponer de `web-servicio-autenticacion:latest`, `postgres:16-alpine`, `rabbitmq:4-management-alpine` y de las dependencias npm del repositorio.

```powershell
git worktree add --detach "$sandbox/baseline" e5b6e2b
Set-Location "$sandbox/baseline"
node "$scripts/compose.mjs" setup
node "$scripts/compose.mjs" baseline
node "$scripts/inventory.mjs" baseline ../before.json
Set-Location $repo
docker build -t mdd-f06-inventory-app:candidate services/inventory-service
Set-Location "$sandbox/baseline"
node "$scripts/compose.mjs" activate candidate
node "$scripts/inventory.mjs" candidate ../candidate.json
node "$scripts/inventory.mjs" canonical ../canonical.json
```

Comparar `before.json` y `candidate.json` por su propiedad `cases`. Los casos usan reservas y movimientos sintéticos vía HTTP, y comprueban SQL y el outbox en el PostgreSQL aislado. Las consultas de visibilidad y persistencia usan la misma fila. El oráculo carga el módulo compilado de M-03 desde la imagen para compararlo con SQL. Las pruebas de CHECK y UNIQUE usan filas sintéticas y registran SQLSTATE. El mensaje duplicado de cancelación se publica en el broker temporal y se comprueba su deduplicación en PostgreSQL.

## Mutación y cierre

```powershell
Set-Location $sandbox
node "$scripts/mutate-m03.mjs" "$repo"
docker build -t mdd-f06-inventory-app:mutated mutation/services/inventory-service
Set-Location "$sandbox/baseline"
node "$scripts/compose.mjs" activate mutated
node "$scripts/inventory.mjs" mutated ../mutated.json
node "$scripts/compose.mjs" activate candidate
node "$scripts/compose.mjs" down
Set-Location $repo
npm.cmd run mdd:check
```

`down` coteja los IDs y estados de contenedores principales, los volúmenes y las redes antes y después de retirar el proyecto aislado. Se pueden retirar las cuatro etiquetas locales `mdd-f06-inventory-app:baseline`, `mdd-f06-inventory-app:candidate`, `mdd-f06-inventory-app:mutated` y `mdd-f06-inventory-auth:baseline`, además del worktree y la carpeta desechable. El expediente excluye credenciales y datos de la tienda.
