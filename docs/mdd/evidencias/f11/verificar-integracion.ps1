param([Parameter(Mandatory)][string]$OutputDirectory)

$ErrorActionPreference = 'Stop'
$outputF11 = (New-Item -ItemType Directory -Force $OutputDirectory).FullName
$env:F10_VISUAL_DIR = Join-Path $outputF11 'perfiles'
$env:F10_BROWSER_REPORT = Join-Path $outputF11 'browser.json'

function Invoke-Recorded([string]$Name, [string[]]$Arguments) {
  & node @Arguments *> (Join-Path $outputF11 "$Name.log")
  $codeF11 = $LASTEXITCODE
  $codeF11 | Set-Content (Join-Path $outputF11 "$Name.exit")
  if ($codeF11 -ne 0) { throw "$Name terminó con salida $codeF11" }
}

Invoke-Recorded 'fixture' @('e2e/f10/prepare-fixture.mjs')
Invoke-Recorded 'playwright' @('node_modules/playwright/cli.js', 'test', '--config', 'playwright.f10.config.ts', 'profiles',
  '--grep', 'USR-05 and USR-10|USR-03 USR-07 USR-08 USR-09')
Invoke-Recorded 'observacion' @('docs/mdd/evidencias/f11/observar.mjs', (Join-Path $outputF11 'observacion.json'))
