param([Parameter(Mandatory)][ValidateSet("v1","v2")][string]$Revision)
$ErrorActionPreference = "Stop"
$evidenceF11 = Join-Path $PSScriptRoot "logs"
$rootF11 = (Resolve-Path (Join-Path $PSScriptRoot "../../../..")).Path
$resultsF11 = [ordered]@{}
function Invoke-Check([string]$Name, [string]$Subdir, [string]$Program, [string[]]$Arguments) {
  Push-Location (Join-Path $rootF11 $Subdir)
  try {
    $startF11 = Get-Date
    $outputF11 = & $Program @Arguments 2>&1
    $codeF11 = $LASTEXITCODE
    $ansiF11 = [string][char]27 + '\[[0-?]*[ -/]*[@-~]'
    $linesF11 = $outputF11 | ForEach-Object { ("$_" -replace $ansiF11, "").Replace($rootF11, "<repo>") }
    ($linesF11 -join "`n").TrimEnd() | Set-Content -Encoding utf8 (Join-Path $evidenceF11 "$Revision-$Name.log")
    $resultsF11[$Name] = [ordered]@{
      path = $Subdir; command = (@($Program) + $Arguments) -join ' '
      exit = $codeF11; seconds = [Math]::Round(((Get-Date) - $startF11).TotalSeconds, 2)
    }
    Write-Output "$Revision $Name $codeF11"
  } finally { Pop-Location }
}
$serviceF11 = "services/logistics-service"
Invoke-Check "logistics" $serviceF11 "npm.cmd" @("test")
Invoke-Check "pick-pack" $serviceF11 "npm.cmd" @("test", "--", "test/pick-pack-characterization.test.ts")
Invoke-Check "contracts" "." "node" @("node_modules/vitest/vitest.mjs", "run", "tests/phase-nine-logistics.test.ts", "tests/phase-ten-tracking.test.ts", "tests/customer-order-fulfillment.test.ts", "tests/phase-six-eventing.test.ts", "tests/phase-seven-realtime.test.ts", "tests/inventory-replenishment.test.ts")
Invoke-Check "mdd-check" "." "npm.cmd" @("run","mdd:check")
Invoke-Check "mdd-test" "." "npm.cmd" @("run","mdd:test")
Invoke-Check "lint" $serviceF11 "npm.cmd" @("run","lint")
Invoke-Check "typecheck" $serviceF11 "npm.cmd" @("run","typecheck")
Invoke-Check "build" $serviceF11 "npm.cmd" @("run","build")
$resultsF11 | ConvertTo-Json -Depth 5 | Set-Content -Encoding utf8 (Join-Path $PSScriptRoot "$Revision-local.json")
if (@($resultsF11.Values | Where-Object exit -ne 0).Count) { exit 1 }
