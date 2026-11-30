param([Parameter(Mandatory)][ValidateSet('v0','v1','v2')][string]$Version,
      [Parameter(Mandatory)][string]$Evidence)
$ErrorActionPreference='Stop'
$Evidence=(New-Item -ItemType Directory -Path $Evidence -Force).FullName
$env:F12_VERSION=$Version
$env:F10_BROWSER_REPORT="$Evidence/browser.json"
$env:F10_VISUAL_DIR="$Evidence/perfiles"
function Run-F12([string]$Name,[string[]]$Arguments) {
  node @Arguments *> "$Evidence/$Name.log"
  $codeF12=$LASTEXITCODE
  $codeF12 | Set-Content "$Evidence/$Name.exit"
  [ordered]@{command=('node '+($Arguments -join ' '));exit=$codeF12} | ConvertTo-Json -Compress | Add-Content "$Evidence/commands.jsonl"
  Write-Output "$Version $Name $codeF12"
}
Run-F12 'fixture' @('e2e/f10/prepare-fixture.mjs')
if((Get-Content "$Evidence/fixture.exit") -ne '0') { exit 1 }
Run-F12 'profiles' @('node_modules/playwright/cli.js','test','--config','playwright.f10.config.ts','profiles')
Run-F12 'observer' @('docs/mdd/evidencias/f12/observar.mjs',"$Evidence/observation.json")
Start-Sleep -Seconds 60
Run-F12 'accounts' @('node_modules/playwright/cli.js','test','--config','playwright.accounts.config.ts','--grep','customer registers from checkout')
if(Test-Path docs/verification-accounts-browser.json) { Copy-Item docs/verification-accounts-browser.json "$Evidence/accounts.json" }
