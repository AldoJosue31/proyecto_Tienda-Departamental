# Expediente de F07

Los resultados JSON conservan los valores observados para una variante sintética. Cada ejecución identifica las seis imágenes por digest local y el oráculo por SHA-256. La comparación recorre todas las propiedades de los resultados, incluidos los intentos de entrega. Los tiempos son UTC. [Informe del piloto](../../PILOTO_M05_RABBITMQ_REALTIME.md) · [Comparación](comparacion.json) · [Comandos y salidas](verificaciones.log)

| Ejecución | Inventory | Realtime | Evidencia |
| --- | --- | --- | --- |
| Antes de editar los adaptadores | F06 | F06 | [Original](baseline.json) |
| Después | F07 | F07 | [Integrada](candidate.json) |
| Actualizar primero Realtime | F06 | F07 | [Productor anterior](oldProducer.json) |
| Actualizar primero Inventory | F07 | F06 | [Lector anterior](oldReader.json) |
| Mutación de la suscripción | Copia integrada | Copia regenerada | [Broker y sockets](mutated.json) · [PIM, etapas y hashes](mutation-hashes.json) |
| Control del tiempo de recuperación | F06/F06 y F07/F07 en dos ejecuciones | Intervalo del publicador de 15 s en ambas | [Original](baseline-controlled.json) · [Integrada](candidate-controlled.json) |

## Reproducción en PowerShell

Desde la raíz Git integrada, con dependencias npm instaladas en la raíz y en los servicios. Las imágenes de soporte locales son `web-servicio-autenticacion:latest`, `postgres:16-alpine` y `rabbitmq:4-management-alpine`. Para reproducir la ejecución histórica, cotejar sus IDs con el JSON original. Reservar los puertos de loopback 38701, 38703, 38706 y 38772, las subredes de la prueba en 10.247, el proyecto `mdd-f07-rf13` y etiquetas `mdd-f07-{inventory,realtime}:{baseline,candidate,mutated}`. Usar un directorio temporal nuevo y disponer de espacio para construir los dos Dockerfiles.

```powershell
$repo = (Get-Location).Path
$scripts = Join-Path $repo 'docs/mdd/evidencias/f07/reproduccion'
$area = Join-Path ([IO.Path]::GetTempPath()) ('mdd-f07-' + [Guid]::NewGuid())
New-Item -ItemType Directory $area | Out-Null
node "$scripts/isolation.mjs" "$area/docker-antes.json"
Push-Location $area
node "$repo/scripts/setup-integration.mjs"
Pop-Location
git worktree add --detach "$area/original" d8083ea
Push-Location "$area/original"
& "$scripts/stack.ps1" baseline build $area
Pop-Location
& "$scripts/stack.ps1" candidate build $area
node "$scripts/mutate.mjs" $area "$area/mutation-hashes.json"
& "$scripts/stack.ps1" mutated build $area
```

Ejecutar cada etapa con un stack nuevo. El proceso de caracterización comprueba las etiquetas de Compose, imágenes, redes, montajes y puertos antes de escribir o detener RabbitMQ. Consume mensajes de una cola observadora durable exclusiva del ensayo. Los dos negativos regresan por la DLQ de la aplicación. El último evento de revisión superior sirve de barrera para comprobar los mensajes que cada socket recibió. Se consulta RabbitMQ hasta que registre seis ACK y cero mensajes pendientes. La lectura de `published_at` se hace después de la confirmación del outbox.

```powershell
foreach ($sample in 'baseline','candidate','oldProducer','oldReader','mutated','baseline-controlled','candidate-controlled') {
  $stage = $sample -replace '-controlled$',''
  $interval = if ($sample.EndsWith('-controlled')) { '15000' } else { '1000' }
  & "$scripts/stack.ps1" $stage up $area -IntervalMs $interval
  if ($LASTEXITCODE) { throw "Error al iniciar $sample" }
  try {
    node "$scripts/characterize.mjs" $area $stage "$area/$sample.json"
    if ($LASTEXITCODE) { throw "Error en $sample" }
  } finally {
    & "$scripts/stack.ps1" $stage down $area
  }
}
node "$scripts/compare.mjs" $area
node "$scripts/isolation.mjs" "$area/docker-despues.json" "$area/docker-antes.json"
npm.cmd run mdd:check
```

Al cerrar la reproducción, retirar el worktree `original`, las seis etiquetas de prueba y el directorio recién creado tras verificar su ruta. El directorio temporal contiene las credenciales efímeras. El expediente conserva únicamente resultados, identificadores y huellas. Los inventarios de [antes](docker-antes.json) y [después](docker-despues.json) incluyen las diez tablas de Inventory monitorizadas en modo de solo lectura.
