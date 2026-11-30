param([Parameter(Mandatory)][string]$Area,[Parameter(Mandatory)][string]$Evidence)
$ErrorActionPreference='Stop'
$areaF12=(Resolve-Path -LiteralPath $Area).Path
$outF12=(Resolve-Path -LiteralPath $Evidence).Path
$logsF12=(Resolve-Path -LiteralPath "$areaF12/logs-v2").Path
$composeF12=@('-p','departamental-five-phases','--env-file','.env.integration','-f','compose.yaml','-f','compose.integration.yaml')
$copyF12=(Resolve-Path -LiteralPath "$areaF12/v2").Path
$containersF12=@(docker ps -aq --filter 'label=com.docker.compose.project=departamental-five-phases')
if($containersF12.Count){
  $workingF12=@(docker inspect --format '{{index .Config.Labels "com.docker.compose.project.working_dir"}}' @containersF12 | Sort-Object -Unique)
  if($workingF12.Count -ne 1 -or $workingF12[0] -ne $copyF12){throw 'Proyecto aislado ajeno'}
}
Push-Location $copyF12
try{
  docker compose @composeF12 down --volumes --rmi local *> "$logsF12/down-v2.log"
  $codeF12=$LASTEXITCODE
  $codeF12 | Set-Content "$logsF12/down-v2.exit"
  if($codeF12 -ne 0){throw 'Docker down devolvió error'}
} finally{Pop-Location}
$mainIdsF12=@(docker ps -aq --filter 'label=com.docker.compose.project=web')
docker inspect --format '{{.Id}} {{.State.StartedAt}} {{.State.FinishedAt}} {{.State.Running}}' @mainIdsF12 | Sort-Object | Set-Content "$areaF12/main-containers-after.txt"
docker volume ls -q --filter 'label=com.docker.compose.project=web' | Sort-Object | Set-Content "$areaF12/main-volumes-after.txt"
docker network ls --no-trunc --format '{{.ID}} {{.Name}}' --filter 'label=com.docker.compose.project=web' | Sort-Object | Set-Content "$areaF12/main-networks-after.txt"
$mainF12=[ordered]@{}
foreach($nameF12 in 'containers','volumes','networks'){
  $beforeF12="$areaF12/main-$nameF12-before.txt"
  $afterF12="$areaF12/main-$nameF12-after.txt"
  $previousF12=(Get-FileHash $beforeF12).Hash
  $currentF12=(Get-FileHash $afterF12).Hash
  $mainF12[$nameF12]=[ordered]@{count=@(Get-Content $afterF12).Count;before=$previousF12;after=$currentF12;equal=($previousF12 -eq $currentF12)}
}
$remainingF12=[ordered]@{
  containers=@(docker ps -aq --filter 'label=com.docker.compose.project=departamental-five-phases').Count
  volumes=@(docker volume ls -q --filter 'label=com.docker.compose.project=departamental-five-phases').Count
  networks=@(docker network ls -q --filter 'label=com.docker.compose.project=departamental-five-phases').Count
  images=@(docker image ls --format '{{.Repository}}:{{.Tag}}' | Where-Object {$_ -like 'departamental-five-phases-*'}).Count
}
$removedF12=@()
foreach($vF12 in 'v0','v1','v2'){
  foreach($fileF12 in (Get-ChildItem -LiteralPath "$areaF12/$vF12" -Filter '.env*' -Force -File | Where-Object Name -ne '.env.example')){
    Remove-Item -LiteralPath $fileF12.FullName
    $removedF12 += "$vF12/$($fileF12.Name)"
  }
}
[ordered]@{
  project='departamental-five-phases'; main=$mainF12; remaining=$remainingF12
  diskBytes=[ordered]@{preflight=[long](Get-Content "$areaF12/disk-preflight.txt");resume=27374505984;final=(Get-PSDrive C).Free}
  downExit=$codeF12;temporaryPrivateFilesRemoved=$removedF12
  temporaryArchivesRetained=$true
} | ConvertTo-Json -Depth 7 | Set-Content -Encoding utf8 "$outF12/docker-cierre.json"
if($remainingF12.Values | Where-Object {$_ -ne 0}){throw 'Restan recursos aislados'}
if($mainF12.Values | Where-Object {!$_.equal}){throw 'El cotejo principal no coincide'}
