# Copia temporal de Fase 08-C

El worktree desechable se retiró y el proyecto aislado quedó sin contenedores, redes, volúmenes ni etiquetas. La revisión automática devolvió `blocked by policy` al intentar el borrado final de la carpeta temporal. Las copias de F08 y F08-B siguen con su propio procedimiento. [Inspección](reanudacion/host-cleanup.json) · [Docker](reanudacion/docker-cotejo.json) · [Limpieza anterior](../cierre-08b/limpieza.md).

Para revisión y ejecución manual en PowerShell 7, este bloque comprueba la ruta literal, el worktree, los recursos aislados y los únicos once enlaces previstos. El borrado de esos enlaces conserva los paquetes a los que apuntan.

```powershell
$ErrorActionPreference = 'Stop'
$only = 'C:\Users\Aldo\AppData\Local\Temp\mdd-f08c-54792e31'
$repo = 'C:\Users\Aldo\Documents\Proyectos\ApliacionWeb\web'
$tempRoot = (Resolve-Path -LiteralPath (Join-Path $env:LOCALAPPDATA 'Temp')).Path
$abs = (Resolve-Path -LiteralPath $only).Path
if ($abs -ne $only -or (Split-Path -Parent $abs) -ne $tempRoot -or
    ((Get-Item -LiteralPath $abs).Attributes -band [IO.FileAttributes]::ReparsePoint)) {
    throw 'Ruta fuera de la copia verificada'
}
$trees = git -C $repo worktree list --porcelain
if ($LASTEXITCODE -or ($trees | Where-Object { $_ -like ('worktree ' + $abs.Replace('\','/') + '/*') })) {
    throw 'Revisar los worktrees activos'
}
$label = 'label=com.docker.compose.project=departamental-five-phases'
if ((docker ps -aq --filter $label) -or $LASTEXITCODE) { throw 'Revisar los contenedores aislados' }
if ((docker network ls -q --filter $label) -or $LASTEXITCODE) { throw 'Revisar las redes aisladas' }
if ((docker volume ls -q --filter $label) -or $LASTEXITCODE) { throw 'Revisar los volúmenes aislados' }
$own = Get-CimInstance Win32_Process -Filter "ProcessId=$PID"
if (Get-CimInstance Win32_Process | Where-Object {
    $_.ProcessId -ne $PID -and $_.ProcessId -ne $own.ParentProcessId -and $_.CommandLine -and
    ($_.CommandLine.Contains($abs, [StringComparison]::OrdinalIgnoreCase) -or
     $_.CommandLine.Contains($abs.Replace('\','/'), [StringComparison]::OrdinalIgnoreCase))
}) { throw 'Un proceso todavía referencia la copia' }
$record = Join-Path $repo 'docs/mdd/evidencias/v1/cierre-08c/reanudacion/host-cleanup.json'
$expected = (Get-Content -LiteralPath $record -Raw | ConvertFrom-Json).links
$deps = Join-Path $tempRoot 'mdd-f08b-662ef561/run'
$links = @(Get-ChildItem -LiteralPath $abs -Recurse -Force -Attributes ReparsePoint)
foreach ($link in $links) {
    $relative = [IO.Path]::GetRelativePath($abs, $link.FullName)
    $suffix = $relative.Split('\', 2)[1]
    if ($expected -notcontains $relative.Replace('\','/') -or $link.LinkType -ne 'Junction' -or
        $link.LinkTarget -ne (Join-Path $deps $suffix)) { throw 'Punto de reanálisis fuera del inventario' }
}
foreach ($link in $links) { Remove-Item -LiteralPath $link.FullName -Force -ErrorAction Stop }
if (Get-ChildItem -LiteralPath $abs -Recurse -Force -Attributes ReparsePoint | Select-Object -First 1) {
    throw 'Quedan puntos de reanálisis'
}
Remove-Item -LiteralPath $abs -Recurse -Force -ErrorAction Stop
if (Test-Path -LiteralPath $only) { throw 'Quedaron archivos temporales' }
```
