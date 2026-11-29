# Copia temporal de Fase 08

La ruta exacta verificada en el host es `C:/Users/Aldo/AppData/Local/Temp/mdd-f08-8ae0d8f8`.

La cuenta local de Windows de Aldo es propietaria de la carpeta y de los archivos sintéticos inspeccionados. La carpeta se utilizó para exportaciones de Git, dependencias y pruebas aisladas. Los SHA-256 de las dos exportaciones principales coinciden con el expediente original. El repositorio original queda fuera de esta ruta y Git registra sus worktrees por separado. La inspección encontró los archivos generados de F08, 18 dotenv sintéticos, ningún punto de reanálisis y ningún proceso o montaje Docker que referenciara la copia. [Inspección de carpeta y propiedad](limpieza-host.json).

La revisión automática rechazó el borrado puntual en F08-B con el motivo `blocked by policy`. El siguiente comando queda para ejecución manual **después de revisar el contenido**. La ruta literal y las guardias limitan el borrado a esa copia temporal.

```powershell
$only = 'C:\Users\Aldo\AppData\Local\Temp\mdd-f08-8ae0d8f8'
if (-not (Test-Path -LiteralPath $only -PathType Container)) { throw 'La copia ya no está en la ruta verificada' }
$path = (Resolve-Path -LiteralPath $only).Path
$tempBase = (Resolve-Path -LiteralPath $env:TEMP).Path
if ($path -ne $only -or (Split-Path -Parent $path) -ne $tempBase) { throw 'La ruta está fuera del TEMP verificado' }
$root = Get-Item -LiteralPath $path -Force
if (($root.Attributes -band [IO.FileAttributes]::ReparsePoint) -or
    (Get-ChildItem -LiteralPath $path -Force -Recurse -Attributes ReparsePoint -ErrorAction Stop | Select-Object -First 1)) {
    throw 'Se encontró un enlace o punto de reanálisis. Revisar antes de continuar.'
}
Remove-Item -LiteralPath $path -Recurse -Force -ErrorAction Stop
if (Test-Path -LiteralPath $only) { throw 'Quedaron archivos en la copia temporal' }
```

## Copia temporal de Fase 08-B

La ruta verificada es `C:/Users/Aldo/AppData/Local/Temp/mdd-f08b-662ef561`. La cuenta local propietaria coincide con la sesión. La copia contiene las exportaciones, dependencias, resultados brutos y credenciales sintéticas; el expediente sanitizado ya quedó en el repositorio. Tras retirar el worktree, se verificaron cero worktrees registrados bajo esa ruta y cero referencias de procesos. Se retiraron sus recursos Docker. El único enlace comprobado es `principal/node_modules`, que apunta a `run/node_modules` dentro de la misma copia. La revisión automática también rechazó este borrado puntual con el motivo `blocked by policy`. [Inspección](limpieza-08b.json) · [Inventario Docker](cotejo-docker.json).

El siguiente bloque es para PowerShell 7. Revisar el contenido antes de ejecutar. Si volviera a haber un proceso o un recurso de pruebas activo, esperar a que termine antes del borrado.

```powershell
$only = 'C:\Users\Aldo\AppData\Local\Temp\mdd-f08b-662ef561'
$repo = 'C:\Users\Aldo\Documents\Proyectos\ApliacionWeb\web'
if (-not (Test-Path -LiteralPath $only -PathType Container)) { throw 'La copia ya no está en la ruta verificada' }
$path = (Resolve-Path -LiteralPath $only).Path
$tempBase = (Resolve-Path -LiteralPath $env:TEMP).Path
$root = Get-Item -LiteralPath $path -Force
if ($path -ne $only -or (Split-Path -Parent $path) -ne $tempBase -or
    ($root.Attributes -band [IO.FileAttributes]::ReparsePoint)) { throw 'La ruta dejó de coincidir con la copia verificada' }
$trees = git -C $repo worktree list --porcelain
if ($LASTEXITCODE -or ($trees | Where-Object { $_.StartsWith('worktree ' + $path.Replace('\','/') + '/', [StringComparison]::OrdinalIgnoreCase) })) {
    throw 'Revisar los worktrees antes de continuar'
}
$own = Get-CimInstance Win32_Process -Filter "ProcessId=$PID"
if (Get-CimInstance Win32_Process | Where-Object {
    $_.ProcessId -ne $PID -and $_.ProcessId -ne $own.ParentProcessId -and $_.CommandLine -and
    ($_.CommandLine.Contains($path, [StringComparison]::OrdinalIgnoreCase) -or
     $_.CommandLine.Contains($path.Replace('\','/'), [StringComparison]::OrdinalIgnoreCase))
}) { throw 'Un proceso todavía referencia esta copia' }
foreach ($project in 'departamental-five-phases','mdd-f08-b-principal-662ef561') {
    $filter = "label=com.docker.compose.project=$project"
    if ((docker ps -aq --filter $filter) -or $LASTEXITCODE) { throw 'Revisar los contenedores aislados' }
    if ((docker volume ls -q --filter $filter) -or $LASTEXITCODE) { throw 'Revisar los volúmenes aislados' }
    if ((docker network ls -q --filter $filter) -or $LASTEXITCODE) { throw 'Revisar las redes aisladas' }
}
$junction = Join-Path $path 'principal/node_modules'
$target = Join-Path $path 'run/node_modules'
$links = @(Get-ChildItem -LiteralPath $path -Force -Recurse -Attributes ReparsePoint -ErrorAction Stop)
foreach ($entry in $links) {
    if ($entry.FullName -ne $junction -or $entry.LinkType -ne 'Junction' -or $entry.LinkTarget -ne $target) {
        throw 'Revisar el nuevo punto de reanálisis antes de continuar'
    }
}
if ($links.Count) { Remove-Item -LiteralPath $junction -Force -ErrorAction Stop }
if (Get-ChildItem -LiteralPath $path -Force -Recurse -Attributes ReparsePoint -ErrorAction Stop | Select-Object -First 1) {
    throw 'Quedaron puntos de reanálisis'
}
Remove-Item -LiteralPath $path -Recurse -Force -ErrorAction Stop
if (Test-Path -LiteralPath $only) { throw 'Quedaron archivos en la copia temporal' }
```
