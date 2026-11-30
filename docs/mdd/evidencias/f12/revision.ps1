param([Parameter(Mandatory)][string]$Repository, [Parameter(Mandatory)][string]$Area, [ValidateSet("v1","v2")][string]$Version,[switch]$ResumeCopy,[switch]$RootInstallRunning)
$ErrorActionPreference='Stop'
$scriptsF12=Join-Path $Repository 'docs/mdd/evidencias/f12'
$copyF12=(New-Item -Type Directory -Force (Join-Path $Area $Version)).FullName
$logsF12=(New-Item -Type Directory -Force (Join-Path $Area "logs-$Version")).FullName
$shaF12=if($Version -eq 'v1'){'6ef0b35b661edf74b1cd680c79945353890cba2f'}else{'8495031c2620f4800839f443d1347218b335cce1'}
if(!$ResumeCopy){
$tarF12=Join-Path $Area "$Version.tar"
git -C $Repository archive --format=tar --output=$tarF12 $shaF12
if($LASTEXITCODE -ne 0){exit $LASTEXITCODE}
tar.exe -xf $tarF12 -C $copyF12
if($LASTEXITCODE -ne 0){exit $LASTEXITCODE}
Remove-Item -LiteralPath $tarF12
}
Push-Location $copyF12
try {
  if($Version -eq 'v1' -and !$RootInstallRunning){
    $rootJobF12=Start-Job -ScriptBlock {
      param($copy,$logs)
      Set-Location $copy
      npm.cmd ci --offline --no-audit --no-fund *> "$logs/npm-ci-offline.log"
      $LASTEXITCODE | Set-Content "$logs/npm-ci-offline.exit"
      if($LASTEXITCODE -ne 0){ npm.cmd ci --no-audit --no-fund *> "$logs/npm-ci.log"; $LASTEXITCODE | Set-Content "$logs/npm-ci.exit" }
    } -ArgumentList $copyF12,$logsF12
  }
  if($Version -eq 'v2'){
    & "$scriptsF12/dependencias.ps1" -Repository (Join-Path $Area 'v1') -Copy $copyF12 | Set-Content "$logsF12/locks.txt"
    $localJobF12=Start-Job -ScriptBlock {
      param($copy,$runner,$evidence)
      Set-Location $copy
      $env:F12_INSTALL_LOGS=(New-Item -Type Directory -Force "$evidence/install").FullName
      Get-ChildItem services -Directory | Where-Object {Test-Path "$($_.FullName)/package-lock.json"} |
        ForEach-Object -Parallel {
          Push-Location $_.FullName
          try{
            $name=$_.Name
            npm.cmd ci --offline --no-audit --no-fund *> "$env:F12_INSTALL_LOGS/$name-offline.log"
            $LASTEXITCODE | Set-Content "$env:F12_INSTALL_LOGS/$name-offline.exit"
            if($LASTEXITCODE -ne 0){npm.cmd ci --no-audit --no-fund *> "$env:F12_INSTALL_LOGS/$name.log"; $LASTEXITCODE | Set-Content "$env:F12_INSTALL_LOGS/$name.exit"}
          } finally {Pop-Location}
        } -ThrottleLimit 3
      foreach($name in (Get-ChildItem services -Directory | Where-Object {Test-Path "$($_.FullName)/package-lock.json"}).Name){
        $last=if(Test-Path "$env:F12_INSTALL_LOGS/$name.exit"){Get-Content "$env:F12_INSTALL_LOGS/$name.exit"}else{Get-Content "$env:F12_INSTALL_LOGS/$name-offline.exit"}
        if($last -ne '0'){throw "Falló npm ci en $name"}
      }
      & $runner -Evidence $evidence -Complete
    } -ArgumentList $copyF12,"$scriptsF12/local.ps1","$logsF12/local"
  }
  node scripts/setup-integration.mjs
  if($LASTEXITCODE -ne 0){exit $LASTEXITCODE}
  (Get-Content .env.integration -Raw).Replace('DATA_NETWORK_PREFIX=10.242','DATA_NETWORK_PREFIX=10.246').Replace('RABBITMQ_HOSTNAME=departamental-rabbit','RABBITMQ_HOSTNAME=mdd-f12-rabbit') | Set-Content .env.integration
  $composeF12=@('-p','departamental-five-phases','--env-file','.env.integration','-f','compose.yaml','-f','compose.integration.yaml')
  if(@(docker ps -aq --filter 'label=com.docker.compose.project=departamental-five-phases').Count -or
     @(docker volume ls -q --filter 'label=com.docker.compose.project=departamental-five-phases').Count -or
     @(docker network ls -q --filter 'label=com.docker.compose.project=departamental-five-phases').Count){throw 'Proyecto aislado en uso'}
  docker compose @composeF12 config --quiet
  $LASTEXITCODE | Set-Content "$logsF12/config.exit"
  if($LASTEXITCODE -ne 0){exit $LASTEXITCODE}
  $servicesF12=if($Version -eq 'v1'){@('servicio-logistica','servicio-inventario','servicio-tiempo-real','servicio-autenticacion','servicio-catalogo','servicio-precios','servicio-pedidos','servicio-analitica','servicio-clientes','servicio-notificaciones','pasarela-api','aplicacion-web')} else {@('servicio-logistica')}
  if((Get-PSDrive C).Free -lt 12GB){throw 'Margen de almacenamiento alcanzado'}
  $buildF12=Start-Process docker -ArgumentList (@('compose','--parallel','3')+$composeF12+@('build')+$servicesF12) -WorkingDirectory $copyF12 -RedirectStandardOutput "$logsF12/build-out.log" -RedirectStandardError "$logsF12/build.log" -WindowStyle Hidden -PassThru
  while(!$buildF12.HasExited) {
    $freeF12=(Get-PSDrive C).Free
    "$([DateTimeOffset]::UtcNow.ToString('o')) $freeF12" | Add-Content "$logsF12/disk.txt"
    if($freeF12 -lt 12GB) { Stop-Process -Id $buildF12.Id; throw 'Compilación detenida por espacio' }
    Start-Sleep -Seconds 7
    $buildF12.Refresh()
  }
  $buildF12.WaitForExit()
  $buildF12.ExitCode | Set-Content "$logsF12/build.exit"
  if($buildF12.ExitCode -ne 0){exit $buildF12.ExitCode}
  & "$scriptsF12/preparar-harness.ps1" -Repository $Repository -Copy $copyF12
  function Start-F12([string]$Name){
    docker compose @composeF12 up -d --no-build --pull never --wait --wait-timeout 300 aplicacion-web servicio-notificaciones smtp-capture *> "$logsF12/$Name.log"
    $exitF12=$LASTEXITCODE
    $exitF12 | Set-Content "$logsF12/$Name.exit"
    return $exitF12
  }
  if((Start-F12 'up') -ne 0 -and (Start-F12 'up-retry') -ne 0){throw 'Stack F12 no saludable tras reintento'}
  $idsF12=@(docker ps -q --filter 'label=com.docker.compose.project=departamental-five-phases')
  docker inspect --format '{{index .Config.Labels "com.docker.compose.service"}} {{.Image}} {{.State.Status}}' @idsF12 | Sort-Object | Set-Content "$logsF12/runtime.txt"
  if($Version -eq 'v1'){
    if($rootJobF12){ Wait-Job $rootJobF12 | Out-Null; Receive-Job $rootJobF12; Remove-Job $rootJobF12 }
    $deadlineF12=(Get-Date).AddMinutes(5)
    do {
      $exactExitF12=if(Test-Path "$logsF12/npm-ci.exit"){Get-Content "$logsF12/npm-ci.exit"}
        elseif(Test-Path "$logsF12/npm-ci-offline.exit"){Get-Content "$logsF12/npm-ci-offline.exit"}
      if($exactExitF12 -ne '0'){Start-Sleep -Seconds 5}
    } while($exactExitF12 -ne '0' -and (Get-Date) -lt $deadlineF12)
    if($exactExitF12 -ne '0'){throw 'Instalación V1 incompleta'}
    & "$scriptsF12/local.ps1" -Evidence "$logsF12/local"
  }
  & "$scriptsF12/campana.ps1" -Version $Version -Evidence "$logsF12/common"
  if($Version -eq 'v2'){
    Wait-Job $localJobF12 | Out-Null
    Receive-Job $localJobF12
    if($localJobF12.State -ne 'Completed'){throw 'Verificación local incompleta'}
    Remove-Job $localJobF12
    $crmCaseF12='services/crm-service/test/f12-crm-key.test.ts'
    Copy-Item "$Repository/docs/mdd/evidencias/f09/reproduccion-crm-key.test.ts.txt" $crmCaseF12
    Push-Location services/crm-service
    try {
      npm.cmd test -- test/f12-crm-key.test.ts *> "$logsF12/crm-f09-diagnostic.log"
      $LASTEXITCODE | Set-Content "$logsF12/crm-f09-diagnostic.exit"
    } finally { Pop-Location; Remove-Item -LiteralPath $crmCaseF12 }
    docker compose @composeF12 down --volumes *> "$logsF12/reset-before-gate.log"
    if($LASTEXITCODE -ne 0){throw 'No se pudo vaciar el proyecto F12'}
    if((Start-F12 'up-gate') -ne 0 -and (Start-F12 'up-gate-retry') -ne 0){throw 'Stack gate no saludable'}
    $env:GITHUB_SHA=$shaF12
    npm.cmd run certify:release -- --skip-stability *> "$logsF12/gate.log"
    $LASTEXITCODE | Set-Content "$logsF12/gate.exit"
    if((Get-Content docs/verification-ci-gate.json -Raw | ConvertFrom-Json).gitSha -ne $shaF12){throw "Reporte del gate sin identidad de V2"}
    Copy-Item docs/verification-ci-gate.json "$logsF12/gate.json"
    if((Get-Content "$logsF12/gate.exit") -ne '0' -and -not (Get-Content "$logsF12/gate.json" -Raw | ConvertFrom-Json).checks.Where({$_.command -like '*verify-close-seven*' -and $_.passed})){
      docker compose @composeF12 down --volumes *> "$logsF12/reset-for-directed.log"
      if($LASTEXITCODE -ne 0){throw 'No se pudo aislar el ensayo dirigido'}
      if((Start-F12 'up-directed') -eq 0 -or (Start-F12 'up-directed-retry') -eq 0){
        node scripts/verify-close-seven.mjs *> "$logsF12/verify-close-seven-directed.log"
        $LASTEXITCODE | Set-Content "$logsF12/verify-close-seven-directed.exit"
      }
    }
    foreach($reportF12 in 'verification-close-seven.json','verification-phases-seven-browser.json','verification-inventory-browser-latency.json'){
      if(Test-Path "docs/$reportF12"){Copy-Item "docs/$reportF12" $logsF12}
    }
  }
} finally { Pop-Location }
