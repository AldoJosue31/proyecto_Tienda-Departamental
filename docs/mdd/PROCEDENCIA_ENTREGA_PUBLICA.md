# Procedencia de la entrega pública MDD

La rama `entrega/mdd-f15-publica` contiene un commit de distribución con el contenido final de F15 y el saneamiento descrito aquí. Su único padre es la base ya pública de `origin/feature/desarrollo-basado-en-modelos`, un ancestro de F15. El historial académico inédito permanece en el expediente local.

## Revisiones de referencia

| Revisión | Commit original | Árbol Git | Disponibilidad |
| --- | --- | --- | --- |
| V0 | `fc297e3c514cd2f0134bfc637f2a018aa6565f75` | `abf1f8b5b6d6940bf5f6999b59a99a5a15783437` | Pública en la referencia `main` verificada. Un clon de rama única de la entrega puede carecer de esta revisión. |
| Candidato MDD previo a mantenimiento | `92363556142b55f23d6c2f8afbfda8cc32b0ca8e` | `f2c576d69df7752fe175dbeb5cd6c1995d6563fe` | Expediente local. |
| V1 certificada en F08-C | `6ef0b35b661edf74b1cd680c79945353890cba2f` | `1345a9df168f24b43b316b7cb694c40f8d876802` | Expediente local. |
| V2 histórica de F11/F12 | `8495031c2620f4800839f443d1347218b335cce1` | `6d4c2eae538c98ee1b4f11719f6ba322d2621b71` | Expediente local. F12 registró 481/481 pruebas y 13/13 controles de certificación local, con la estabilidad de 30 minutos omitida. |
| Candidata corregida después de F13-B | `ffd26879e973895bc480cbf255905131827c5b8a` | `9f3432e4aaa6d5d5f1d1677ee6aa8ea02c0efb42` | Expediente local. QG-CR-01 aprobado. Certificación integrada pendiente. |
| Cierre original F15 | `669179feb2582da6d3e47e464dbe093a53f73f1e` | `f36327a21c3a20b209091f895d75ac0607a7cf49` | Expediente local. Origen del contenido de esta entrega. |
| Base pública de distribución | `0604c20ad27a9c3b999f953e146fee71154f5c62` | `3c01a0606bdd5421888a6c0c72e888218ec067ed` | Pública en la referencia `feature/desarrollo-basado-en-modelos` verificada. Único padre del commit de distribución. |

Para identificar la revisión de distribución, ejecutar `git show -s --format='%H %T %P'` sobre el commit recibido. Los SHA históricos identifican las revisiones de sus informes. Los comandos que requieren los objetos históricos, incluidos los comparadores de revisión y el verificador F15, se ejecutan desde el expediente local autorizado. En la distribución se pueden consultar los resultados archivados desde el [índice de evidencias](INDICE_EVIDENCIAS.md).

## Saneamiento y evidencia

Las raíces absolutas de una cuenta local se sustituyeron por `<workspace>` o `<temp>`. Se conservaron los sufijos, los comandos y sus resultados. El identificador interno de Codex se sustituyó por el alias estable `sesion-codex-f09-tester`. Las rutas de la tabla son relativas a `docs/mdd/`, con la carpeta `evidencias/` implícita para los anexos.

| Categoría | Archivos |
| --- | --- |
| Raíz de trabajo en nueve logs | `f06/logs/verificaciones.log` y los ocho archivos `f11/logs/{v1,v2}-{contracts,logistics,mdd-test,pick-pack}.log`. |
| Raíz de trabajo en el expediente delegado | `f09/agente-tester.md` y `f09/prompt-delegado.md`. |
| Raíz temporal o de trabajo en registros de campaña y limpieza | `f12/{v0,v1,v2}/commands.jsonl`, `simulacion-usuarios/README.md`, `v1/cierre-08b/limpieza-host.json`, `v1/cierre-08b/limpieza.md` y `v1/cierre-08c/limpieza-host.md`. |
| Alias de conversación | `evidencias/f09/ejecuciones.json` y `pruebas/INFORME_AGENTE_TESTER.md`. |
| Inventario de red | `v1/logs/pre-existing-networks.log`. Se conservaron 25 entradas en su orden, con 23 subredes privadas registradas y dos entradas sin subred registrada. Se omitieron los nombres y rangos. Los cotejos de aislamiento permanecen en los informes originales de cada ensayo. |
| Nombres repetidos en anexos Docker | `f07/docker-{antes,despues}.json`, `f09/entorno.json`, `v1/{before,after}.json`, `v1/cierre-08b/docker.json`, `v1/cierre-08c/docker-before.json` y `v1/cierre-08c/reanudacion/docker-{after,after-first,after-user-restart}.json`. Se reutilizaron los alias del inventario para conservar las comparaciones. |

Los blobs originales de los 31 archivos saneados quedan fuera de la ascendencia de la distribución. El cotejo usa la diferencia entre los objetos alcanzables desde la entrega y los alcanzables desde las tres referencias públicas verificadas. La autoría de la distribución usa una identidad Git ya pública. Las versiones Word, los temporales de Office y las rutas locales ya alcanzables desde ramas públicas conservan esa exposición histórica. El [informe de privacidad](REVISION_PUBLICACION.md) documenta la revisión anterior.

## Identidad funcional

El cotejo de modo, tipo e identificador de cada ruta confirma que todo el contenido fuera de `docs/` y del README raíz coincide exactamente con F15 y con `ffd2687`. Esto incluye la aplicación web, microservicios, PIM, PSM, metamodelos, transformadores M2M y M2T, TypeScript generado, pruebas, scripts, contratos, dependencias, lockfiles, Dockerfiles, Compose y GitHub Actions. Los scripts, contratos, capturas y diagramas de evidencia conservan sus blobs de F15. El delta frente a F15 se limita a los 31 archivos saneados, los ajustes de orientación en README, guía, índice y auditoría, y este documento.

En una copia autorizada que disponga de ambos historiales, sustituir `<sha-publico>` por el SHA de distribución. Los comandos deben terminar con código cero y salida vacía en el alcance indicado.

```sh
git diff --exit-code 669179feb2582da6d3e47e464dbe093a53f73f1e <sha-publico> -- . ':(exclude)docs/**' ':(exclude)README.md'
git diff --exit-code ffd26879e973895bc480cbf255905131827c5b8a <sha-publico> -- . ':(exclude)docs/**' ':(exclude)README.md'
```

## Consulta autorizada del expediente original

1. Solicitar al responsable académico acceso al expediente, indicando los SHA, anexos o verificaciones requeridos.
2. Una vez autorizado, usar la copia de custodia local o una copia privada facilitada por el responsable. Para cotejar una revisión, ejecutar `git show -s --format='%H %T' <sha>` y comparar con la tabla.
3. Para repetir un verificador histórico, usar un checkout desechable y el protocolo de su fase. Registrar la revisión y el alcance del resultado y compartir las evidencias autorizadas.

## Estado de entrega

Preparación académica **LISTO CON OBSERVACIONES**, con diez criterios cumplidos y **AC-10 y AC-12 parciales**. Calidad técnica **BLOQUEADO POR FALTA DE EVIDENCIA** por las obligaciones abiertas de RNF-09 y RNF-10. Aprobación humana **PENDIENTE**. Sigue pendiente el ensayo de instalación y demostración integral desde una copia limpia. Las 481 pruebas y la certificación 13/13 corresponden a V2 histórica. [Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15)

La ejecución remota `46386192113` certificó `652828a58ecb65ae5a972205dad1b18832dbe939` (árbol `9b9c3a662d231a5408ce4634a5da9052cc51ec58`) con 14/14 jobs, 14/14 controles y estabilidad de 30 minutos. El cierre es un commit documental posterior y tiene como único padre el SHA certificado. La comparación se puede reproducir en el commit documental mediante `git diff --name-only 652828a58ecb65ae5a972205dad1b18832dbe939 HEAD` y `git diff --exit-code 652828a58ecb65ae5a972205dad1b18832dbe939 HEAD -- . ':(exclude)docs/mdd/**' ':(exclude)README.md'`. El cambio se circunscribe a Markdown y reportes JSON del expediente. [Ejecución](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113) · [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md)
