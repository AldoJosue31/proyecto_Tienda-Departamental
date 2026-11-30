param([Parameter(Mandatory)][string]$Area,[Parameter(Mandatory)][string]$Destination,[ValidateSet('v0','v1','v2')][string]$Version,[switch]$CampaignOnly)
$ErrorActionPreference='Stop'
$sourceF12=(Resolve-Path "$Area/logs-$Version").Path
$destF12=(New-Item -ItemType Directory -Force "$Destination/$Version").FullName
$ansiF12=[string][char]27+'\[[0-?]*[ -/]*[@-~]'
foreach($fileF12 in (Get-ChildItem $sourceF12 -Recurse -File)){
  $relativeF12=[IO.Path]::GetRelativePath($sourceF12,$fileF12.FullName).Replace('\','/')
  if($CampaignOnly -and $relativeF12 -notmatch '^(common|retry-USR-01)/'){continue}
  if($relativeF12 -eq 'common.exit' -or $relativeF12 -match '(^|/)playwright-output/'){continue}
  if($relativeF12.StartsWith('common/')){ $relativeF12=$relativeF12.Substring(7) }
  $targetF12=Join-Path $destF12 $relativeF12
  New-Item -ItemType Directory -Force (Split-Path $targetF12 -Parent) | Out-Null
  if($fileF12.Extension -eq '.png'){Copy-Item -LiteralPath $fileF12.FullName -Destination $targetF12;continue}
  $rawF12=[IO.File]::ReadAllText($fileF12.FullName)
  $cleanF12=($rawF12 -replace $ansiF12,'').Replace($Area,'<aislado-f12>').Replace($Area.Replace('\','/'),'<aislado-f12>')
  if($cleanF12 -match '(?i)-----BEGIN.*PRIVATE KEY-----|authorization:\s*bearer\s+\S+|eyJ[a-zA-Z0-9_-]{20,}|https?://[^/\s]+/[^\s]*[#?]token=') {
    "Se excluyó el archivo $relativeF12 por coincidencia de datos privados." | Add-Content "$destF12/privacidad.txt"
    continue
  }
  [IO.File]::WriteAllText($targetF12,(($cleanF12 -replace '(?m)[ \t]+\r?$','').TrimEnd()+"`n"))
}
