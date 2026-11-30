# Quality Gate · Fase 13

El Quality Gate exige evidencia aplicable de código, modelos, integración, seguridad y conformidad del producto. El job **Quality Gate** consolida los controles automáticos de GitHub Actions. La [matriz de calidad](MATRIZ_CONTROL_CALIDAD.md) añade la revisión documental, los defectos, la evaluación de requisitos y las decisiones humanas que forman el [acta](ACTA_CONTROL_CALIDAD.md).

## Auditoría dirigida del workflow

El único workflow es `Application checks`. Conserva `workflow_dispatch`, push a `develop`, `main` y `codex/cierre-*` con exclusión de `docs/**` y `compose.release*.yaml`, y pull requests con destino `main`. La concurrencia se agrupa por workflow y ref y cancela ejecuciones anteriores. El permiso general es `contents: read`. Los jobs `web`, `services` y `release-integration` eran independientes y sus definiciones se conservaron íntegras.

| Job | Controles y condición de fallo |
| --- | --- |
| `web` | Ubuntu, Node 22 y `npm ci` raíz. ESLint sobre los patrones del workflow, tipos, Vitest, `node:test`, auditoría de producción con umbral alto y build. Las suites incluyen contratos y caracterización existentes. Un paso con error impide el éxito del job. |
| `services` | Matriz de diez servicios con su propio lockfile, instalación, tipos, lint, pruebas y build. `fail-fast: false` permite terminar las otras celdas si una falla. Cada microservicio conserva su compilación independiente. |
| `release-integration` | Instala desde los once lockfiles, compila los servicios consumidos por los runners, instala Chromium, prepara credenciales sintéticas y crea el Compose aislado. Exige la auditoría de producción de los once paquetes y ejecuta `npm run certify:release` en secuencia. El script exige todos sus pasos, incluidos API, autorización, persistencia, reintentos/DLQ, Playwright y estabilidad de 30 minutos. El timeout del job es 90 minutos. Conserva la publicación `release-verification` y el apagado de Compose con `always()`. |
| `mdd` | Nuevo job independiente en Ubuntu y Node 22 con el lockfile raíz. Prohíbe persistir las credenciales del checkout. Corre la misma secuencia que la comprobación local de MDD y falla ante cualquier error. |
| `quality-gate` | Nuevo job con dependencias directas de los cuatro jobs y permisos vacíos. Evalúa sus estados incluso cuando falla un predecesor y escribe un resumen por SHA. Exige exactamente `success` de cada uno. Una cancelación que impida publicar el resumen deja la ejecución sin resultado favorable. |

Las brechas detectadas eran la ausencia de un paso MDD explícito antes de regenerar y la ausencia de un resultado conjunto que rechazara fallos u omisiones. La evidencia de release se mantiene en la lista de JSON del workflow. El estado del job y el SHA del gate oficial identifican la ejecución. La mera presencia de un JSON suplementario, algunos de los cuales tienen copia histórica versionada, carece de valor como prueba de ejecución. [Workflow](../../.github/workflows/ci.yml) · [Certificador](../../scripts/certify-release.mjs) · [Contexto `needs` de GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts#needs-context).

## Comprobación local de MDD

Usar la raíz de un checkout con Git, los modelos y artefactos versionados, Node y npm. Usar Node 22 para reproducir el entorno configurado en CI. Instalar solo desde `package-lock.json`. Para explorar fallos o relaciones entre modelos, usar un worktree temporal.

```sh
npm ci
node scripts/check-mdd-quality.mjs
```

1. `npm run mdd:validate` valida los metamodelos a través de los esquemas, PIM y PSM presentes, restricciones semánticas e identificadores. La semántica existente permite validar aunque falte un PSM. El siguiente paso exige el inventario completo.
2. `npm run mdd:check` calcula dos veces la salida M2M/M2T y compara sus bytes entre sí y con los tres PSM y cuatro módulos de disco. Detecta faltantes, extras, cambios, entradas incompatibles y generación no determinista. El control de Git comprueba que las salidas coincidan con el checkout antes de escribir.
3. `npm run mdd:transform` reconstruye PSM a partir del PIM. El control de Git exige que el inventario siga coincidiendo.
4. `npm run mdd:generate` emite TypeScript a partir de los PSM. El control de Git exige la misma huella y `npm run mdd:check` reconfirma la relación completa.
5. `npm run mdd:test` ejecuta Vitest y los contratos de tipos. La suite incluye regeneración desde raíces vacías, determinismo, identificadores, límites y contratos. El uso efectivo en Logistics, Inventory y Realtime se comprueba en integración y con los oráculos de los pilotos.

El script termina con `0` cuando pasan todos sus pasos y `1` ante cualquier fallo, e imprime el comando, su diagnóstico y el código del subproceso. `mdd:check` por sí solo devuelve `1` para deriva o generación no determinista, `2` para modelo o mapeo inválido y `3` para fallo operativo de la infraestructura MDD. Un paso fallido detiene la secuencia. Revisar el primer fallo y reproducir desde el mismo SHA con el lockfile. La regeneración y la comprobación local deben ejecutarse sobre un checkout de trabajo destinado a validación. El script comprueba las salidas antes de autorizar la regeneración y vuelve a comprobarlas después de cada escritura. [Semántica de los comandos](INFRAESTRUCTURA_MDD.md) · [Secuencia](../../scripts/check-mdd-quality.mjs).

## Resultado remoto y evaluación de una revisión

En un evento configurado, abrir `Application checks` para el SHA evaluado y consultar el resultado **Quality Gate**. Su paso de agregación usa salida `0` para cuatro éxitos y `1` para cualquier estado distinto, incluido vacío. El resumen contiene solo el SHA y los cuatro estados. Las evidencias de release proceden de los reportes permitidos. Los scripts generan configuraciones y fixtures privados en el runner y excluyen del upload `.env*`, cookies, trazas y videos. El gate automático requiere red hacia el registro npm, Ubuntu, Node 22, Docker con Compose, imágenes de infraestructura, Chromium y el espacio necesario para el stack aislado. Un fallo de infraestructura impide el éxito automático de esa ejecución.

La auditoría de producción sigue siendo obligatoria y bloquea hallazgos altos o críticos con el umbral existente. La consulta de dependencias de desarrollo se registra por fecha y alcance como seguimiento separado. El resultado de seguridad se renueva aunque los locks coincidan, porque cambia la base de avisos. Los procedimientos de restauración y custodia de credenciales se mantienen bajo el responsable operativo. [Auditoría de release](../../scripts/audit-release-dependencies.mjs) · [Evidencia F13](evidencias/f13/README.md).

Para la evaluación documental, cotejar SHA y árbol, entradas, locks, oráculos, entorno y alcance de cada reporte. Los resultados históricos se pueden aplicar al alcance que cubren si estos insumos se conservan. Una revisión con controles cambiados requiere probar los cambios, y una comprobación local conserva su plataforma y alcance. Una prueba de Bash con estados simulados verifica la lógica del agregador. La evidencia oficial de una ejecución requiere el resultado de Actions asociado al SHA. En F13 el YAML se validó localmente y el workflow quedó configurado. [Aplicabilidad y resultados](evidencias/f13/README.md).

El dictamen de producto exige los controles obligatorios aplicables. El diagnóstico histórico y la revisión contractual de CRM se registran en QG-CR-01. Desde F13-B las suites estándar de web y CRM ejercitan las dos fronteras. La decisión de producto queda en el acta junto con los pendientes de evidencia. Ante incumplimiento comprobado corresponde **RECHAZADO**. Si no hay incumplimiento comprobado y falta evidencia requerida, corresponde **BLOQUEADO POR FALTA DE EVIDENCIA**. **APROBADO TÉCNICAMENTE** requiere evidencia favorable de todos los criterios obligatorios. La aceptación formal de objetivos, tratamiento de riesgos y autorización de entrega corresponden al responsable humano. [Acta](ACTA_CONTROL_CALIDAD.md).


### Compatibilidad del runner de integración

La ejecución [46384615129](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46384615129), correspondiente a `6f24c965df1cfa14da4e27adfb5b7d7e408bc759`, aprobó doce jobs. `release-integration` falló al instalar Chromium porque `ubuntu-latest` resolvió a Ubuntu 26.04, fuera de las plataformas compatibles con Playwright 1.58.2. El agregador registró el fallo de integración. La limpieza también falló porque la preparación todavía no había generado `.env.integration`.

El job de integración fija `ubuntu-24.04` y conserva la versión de Playwright y la certificación con 30 minutos de estabilidad. La limpieza se ejecuta incluso tras un fallo cuando existe `.env.integration`. El workflow retira los reportes versionados de la lista de subida únicamente en el checkout desechable del runner, antes de ejecutar las verificaciones. El artefacto `release-verification` reúne los reportes generados en ese intento. La certificación completada comprueba el SHA del reporte contra `GITHUB_SHA`. Para acreditar CI, consultar la conclusión y los jobs de esa ejecución junto con el reporte del mismo SHA.

## Regresión obligatoria de CRM desde F13-B

Los casos de `services/crm-service/test/campaign-idempotency-key.test.ts` se ejecutan en la celda CRM del job `services` y los de `tests/crm-campaign-route.test.ts` en `web`, ambos por `npm test`. Restituir en una copia temporal el comportamiento anterior de cualquiera de las fronteras deja su suite en fallo y el agregador exige ambos jobs exitosos. La idempotencia con persistencia se comprobó por HTTP y PostgreSQL aislado. El resultado de certificación integrada y el remoto conservan sus propios criterios de evidencia. [Ejecuciones y alcance](evidencias/f13/cierre-13b/README.md).

Para reproducir el job `mdd` en Windows, ejecutar la secuencia en un worktree con las dependencias raíz. En F13-B `git status --ignored=matching` devolvió directorios ignorados de CRM después de su instalación y compilación en el mismo worktree. El inventario canónico de MDD había aprobado. La reconfirmación en el entorno del job, con los directorios temporales de CRM apartados, completó los cinco comandos. [Registro de intentos](evidencias/f13/cierre-13b/controles-locales.json).

## Resultado remoto certificado de F15

La ejecución `46386192113` aprobó `652828a58ecb65ae5a972205dad1b18832dbe939` en `entrega/mdd-f15-publica`. Aprobó web, las diez celdas de servicios, release-integration, MDD y Quality Gate (14/14 jobs). Los 14 controles del gate integrado incluyeron 30 minutos de estabilidad. El dictamen de producto conserva los controles obligatorios de RNF-09 y RNF-10 pendientes, junto con la aprobación humana. [GitHub Actions](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113) · [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md) · [Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15)
