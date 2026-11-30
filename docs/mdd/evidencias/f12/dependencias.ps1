param([Parameter(Mandatory)][string]$Repository,[Parameter(Mandatory)][string]$Copy,[switch]$Services)
$ErrorActionPreference='Stop'
$foldersF12=@('.')
if($Services){ $foldersF12 += Get-ChildItem "$Copy/services" -Directory | Where-Object {Test-Path "$($_.FullName)/package-lock.json"} | ForEach-Object { "services/$($_.Name)" } }
foreach($folderF12 in $foldersF12){
  $sourceF12=(Resolve-Path "$Repository/$folderF12").Path
  $destF12=(Resolve-Path "$Copy/$folderF12").Path
  $sourceHashF12=(Get-FileHash "$sourceF12/package-lock.json").Hash
  if($sourceHashF12 -ne (Get-FileHash "$destF12/package-lock.json").Hash) { throw "Lock distinto para $folderF12" }
  node -e 'const assert=require("node:assert/strict"); const path=require("node:path"); const root=process.argv[1]; const canon=require(path.join(root,"package-lock.json")).packages; const installed=require(path.join(root,"node_modules/.package-lock.json")).packages; for(const [name, actual] of Object.entries(installed)){const expected=canon[name]; assert.ok(expected,name); assert.equal(actual.version,expected.version,name); assert.equal(actual.integrity,expected.integrity,name)} for(const [name,pkg] of Object.entries(canon)) if(name&&!pkg.optional&&!pkg.devOptional) assert.ok(installed[name],name);' $sourceF12
  if($LASTEXITCODE -ne 0) { throw "Instalación distinta en $folderF12" }
  New-Item -Type Junction -Path "$destF12/node_modules" -Target "$sourceF12/node_modules" | Out-Null
  "$folderF12 $sourceHashF12"
}
