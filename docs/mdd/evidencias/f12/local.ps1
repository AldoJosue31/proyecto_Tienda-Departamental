param([Parameter(Mandatory)][string]$Evidence,[switch]$Complete)
$ErrorActionPreference='Stop'
$Evidence=(New-Item -ItemType Directory -Path $Evidence -Force).FullName
$repoF12=(Get-Location).Path
function Run-Local([string]$Scope,[string]$Name,[string[]]$Arguments){
 Push-Location "$repoF12/$Scope"
 try {
   $idF12=($Scope -replace '^\.$','web' -replace '^services/','')+'-'+$Name
   $startF12=Get-Date
   npm.cmd @Arguments *> "$Evidence/$idF12.log"
   $codeF12=$LASTEXITCODE
   [ordered]@{scope=$Scope;name=$Name;command=('npm '+($Arguments -join ' '));exit=$codeF12;seconds=[math]::Round(((Get-Date)-$startF12).TotalSeconds,1)} | ConvertTo-Json -Compress | Add-Content "$Evidence/local.jsonl"
   "$idF12 $codeF12"
 } finally { Pop-Location }
}
$filesF12=@('models/psm/M-01.json','models/psm/M-03.json','models/psm/M-05.json',
'services/logistics-service/src/generated/pick-pack.generated.ts','services/inventory-service/src/generated/stock-event.generated.ts',
'services/inventory-service/src/generated/stock-rules.generated.ts','services/realtime-service/src/generated/stock-binding.generated.ts')
function Hash-MDD { foreach($fileF12 in $filesF12){ "$fileF12 $((Get-FileHash $fileF12).Hash)" } }
Hash-MDD | Set-Content "$Evidence/mdd-initial.txt"
Run-Local '.' 'mdd-validate' @('run','mdd:validate')
foreach($i in 1,2) {
 Run-Local '.' "mdd-transform-$i" @('run','mdd:transform')
 Run-Local '.' "mdd-generate-$i" @('run','mdd:generate')
 Hash-MDD | Set-Content "$Evidence/mdd-$i.txt"
}
Run-Local '.' 'mdd-check' @('run','mdd:check')
Run-Local '.' 'mdd-test' @('run','mdd:test')
if(Compare-Object (Get-Content "$Evidence/mdd-initial.txt") (Get-Content "$Evidence/mdd-1.txt") -SyncWindow 0) { throw 'Deriva al regenerar' }
if(Compare-Object (Get-Content "$Evidence/mdd-initial.txt") (Get-Content "$Evidence/mdd-2.txt") -SyncWindow 0) { throw 'Generación no determinista' }
if($Complete) {
 $packagesF12=@('.')+(Get-ChildItem services -Directory | Where-Object { Test-Path "$($_.FullName)/package-lock.json" } | ForEach-Object { "services/$($_.Name)" })
 foreach($scopeF12 in $packagesF12) {
   foreach($checkF12 in @('test','lint','typecheck','build')){
      if($checkF12 -eq 'build' -and (Get-PSDrive C).Free -lt 12GB){ throw 'Margen de almacenamiento alcanzado' }
      Run-Local $scopeF12 $checkF12 @('run',$checkF12)
   }
 }
}
