param([Parameter(Mandatory)][string]$Repository, [Parameter(Mandatory)][string]$Area)
$ErrorActionPreference='Stop'
$copyF12=(Resolve-Path "$Area/v2").Path
$logsF12=(Resolve-Path "$Area/logs-v2").Path
$shaF12='8495031c2620f4800839f443d1347218b335cce1'
$composeF12=@('-p','departamental-five-phases','--env-file','.env.integration','-f','compose.yaml','-f','compose.integration.yaml')
$deadlineF12=(Get-Date).AddMinutes(20)
while(!(Test-Path "$logsF12/common/accounts.exit") -or !(Test-Path "$logsF12/local/complete.exit")){
  if((Get-Date) -ge $deadlineF12){throw 'La campaña común o la local todavía no terminó'}
  Start-Sleep -Seconds 15
}
Push-Location $copyF12
try {
  $crmCaseF12='services/crm-service/test/f12-crm-key.test.ts'
  Copy-Item "$Repository/docs/mdd/evidencias/f09/reproduccion-crm-key.test.ts.txt" $crmCaseF12
  Push-Location services/crm-service
  try{
    npm.cmd test -- test/f12-crm-key.test.ts *> "$logsF12/crm-f09-diagnostic.log"
    $LASTEXITCODE | Set-Content "$logsF12/crm-f09-diagnostic.exit"
  } finally {Pop-Location; Remove-Item -LiteralPath $crmCaseF12}
  function Reset-Stack([string]$Name) {
    docker compose @composeF12 down --volumes *> "$logsF12/reset-$Name.log"
    $LASTEXITCODE | Set-Content "$logsF12/reset-$Name.exit"
    if($LASTEXITCODE -ne 0){throw "Reinicio aislado falló para $Name"}
    foreach($suffix in @('first','retry','recovered')){
      docker compose @composeF12 up -d --no-build --pull never --wait --wait-timeout 300 aplicacion-web servicio-notificaciones smtp-capture *> "$logsF12/up-$Name-$suffix.log"
      $codeF12=$LASTEXITCODE
      $codeF12 | Set-Content "$logsF12/up-$Name-$suffix.exit"
      if($codeF12 -eq 0){return}
      if($suffix -ne 'recovered'){Start-Sleep -Seconds 25}
    }
    throw "Arranque aislado bloqueado para $Name"
  }
  Reset-Stack 'gate'
  $env:GITHUB_SHA=$shaF12
  npm.cmd run certify:release -- --skip-stability *> "$logsF12/gate.log"
  $gateF12=$LASTEXITCODE
  $gateF12 | Set-Content "$logsF12/gate.exit"
  $reportF12=Get-Content docs/verification-ci-gate.json -Raw | ConvertFrom-Json
  if($reportF12.gitSha -ne $shaF12){throw 'Reporte del gate sin identidad V2'}
  Copy-Item docs/verification-ci-gate.json "$logsF12/gate.json"
  foreach($fileF12 in 'verification-accounts-browser.json','verification-phases-four-six-browser.json','verification-close-seven.json','verification-phases-seven-browser.json','verification-inventory-browser-latency.json'){
    if((Test-Path "docs/$fileF12") -and (Get-Item "docs/$fileF12").LastWriteTimeUtc -gt (Get-Item "$logsF12/up-gate-first.log").CreationTimeUtc){
      Copy-Item "docs/$fileF12" $logsF12
    }
  }
  if($gateF12 -ne 0 -and !$reportF12.checks.Where({$_.command -like '*verify-close-seven*' -and $_.passed})){
    Reset-Stack 'directed'
    node scripts/verify-close-seven.mjs *> "$logsF12/verify-close-seven-directed.log"
    $LASTEXITCODE | Set-Content "$logsF12/verify-close-seven-directed.exit"
    if(Test-Path docs/verification-close-seven.json){Copy-Item docs/verification-close-seven.json "$logsF12/close-seven-directed.json"}
  }
} finally {Pop-Location}
