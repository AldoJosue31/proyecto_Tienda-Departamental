param([Parameter(Mandatory)][ValidateSet('baseline','candidate','mutated','oldProducer','oldReader')]$Stage,
      [Parameter(Mandatory)][ValidateSet('build','up','down')]$Action,
      [Parameter(Mandatory)]$Sandbox,
      [ValidateSet('1000','15000')]$IntervalMs = '1000')
$ErrorActionPreference = 'Stop'
$repo = (Get-Location).Path
$area = (Resolve-Path -LiteralPath $Sandbox).Path
if ((Split-Path $area -Leaf) -notlike 'mdd-f07-*') { throw 'Directorio temporal incorrecto' }
$project = 'mdd-f07-rf13'
$env:F07_INTERVAL_MS = $IntervalMs
$env:F07_INVENTORY = switch ($Stage) { oldProducer { 'baseline' } oldReader { 'candidate' } default { $Stage } }
$env:F07_REALTIME = switch ($Stage) { oldProducer { 'candidate' } oldReader { 'baseline' } default { $Stage } }
$overlay = Join-Path $PSScriptRoot 'compose.yaml'
$source = if ($Stage -eq 'mutated') { Join-Path $area 'mutation' } else { $repo }
if ($Action -eq 'build') {
  if ($Stage -in 'oldProducer','oldReader') { throw 'Las pruebas mixtas usan las dos imágenes ya construidas' }
  if ($Stage -eq 'baseline') {
    git diff --quiet d8083ea -- services/inventory-service services/realtime-service
    if ($LASTEXITCODE) { throw 'Construir baseline desde un worktree limpio de d8083ea' }
  }
  foreach ($svc in 'inventory','realtime') {
    docker build -t "mdd-f07-${svc}:$Stage" (Join-Path $source "services/$svc-service")
    if ($LASTEXITCODE) { exit $LASTEXITCODE }
  }
  exit 0
}
$cfg = @('compose','-p',$project,'--env-file',"$area/.env.integration",'-f',"$repo/compose.yaml",'-f',$overlay)
if ($Action -eq 'down') {
  docker @cfg down --volumes
  exit $LASTEXITCODE
}
foreach ($argsList in @(@('ps','-aq'),@('network','ls','-q'),@('volume','ls','-q'))) {
  $occupied = docker @argsList --filter "label=com.docker.compose.project=$project"
  if ($LASTEXITCODE -or $occupied) { throw 'El proyecto temporal debe estar vacío' }
}
$env:DATA_NETWORK_PREFIX = '10.247'
$env:RABBITMQ_HOSTNAME = 'mdd-f07-rabbit'
docker @cfg config --quiet
if ($LASTEXITCODE) { exit $LASTEXITCODE }
docker @cfg up --wait --wait-timeout 180 --no-build --pull never servicio-autenticacion servicio-inventario servicio-tiempo-real
exit $LASTEXITCODE
