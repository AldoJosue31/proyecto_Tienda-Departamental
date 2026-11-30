# Evidencias de testing · Fase 09

[Plan](../../pruebas/PLAN_PRUEBAS.md) · [Catálogo formal](../../pruebas/CATALOGO_CASOS_PRUEBA.md) · [Defectos](../../pruebas/REGISTRO_DEFECTOS.md) · [Comandos, códigos y horas UTC](ejecuciones.json) · [Inspección de entorno](entorno.json) · [Agente tester](agente-tester.md)

## Revisión y protección del proyecto

El repositorio Git se encuentra en web. La rama F09 nació del cierre documental 2bc83a3. Se aplicaron, en orden, 6ce91ac, a28c415, 33afcb6 y 6ef0b35 con `git cherry-pick -x`. La base resultante fbd932c tiene el contenido funcional de 6ef0b35 fuera de docs/mdd y el expediente documental de 2bc83a3. Los cotejos de Git devolvieron 0. Las referencias de V0, candidato MDD, mantenimiento B/C y main se conservan en el registro. El código de producto, modelos y consumidores no cambió en el commit de testing.

## Inventario reutilizable

| Paquete o familia | V0 | Antes de F09 | Ejecutado F09 con lockfile | Evidencia de F09 |
| --- | ---: | ---: | ---: | --- |
| Web fuera de MDD | 144 | 144 | 144/144 | [226 Vitest globales y 9 node:test](logs/web.log) · [Archivos recopilados](logs/web-inventory.log) |
| Infraestructura MDD incluida en Vitest web | 0 | 91 | 91/91 | [Identidades recopiladas](logs/web-inventory.log) · [Deriva cero](logs/mdd-check.log) · [Tipos](logs/mdd-types.log) |
| Auth | 36 | 36 | 36/36 | [Log](logs/auth.log) |
| Catalog | 30 | 30 | 30/30 | [Log](logs/catalog.log) |
| Inventory | 13 | 13 | 16/16 | [Log](logs/inventory.log) |
| Pricing | 24 | 24 | 24/24 | [Log](logs/pricing.log) |
| Orders | 23 | 23 | 23/23 | [Log](logs/orders.log) |
| Realtime | 16 | 16 | 16/16 | [Log](logs/realtime.log) |
| Analytics | 17 | 17 | 17/17 | [Log](logs/analytics.log) |
| Logistics | 18 | 35 | 35/35 | [Log](logs/logistics.log) |
| CRM | 19 | 19 | 19/19 | [Log](logs/crm.log) |
| Notification | 24 | 24 | 24/24 | [Log](logs/notification.log) |
| **Total de instancias de suites estándar** | **364** | **472** | **475/475** | **90 archivos Vitest y 2 archivos node:test en F09** |

Las 364 pruebas originales provienen de [V0, Verificación local](../v0/README.md#verificación-local-actual). Las 108 añadidas antes de F09 se distribuyen en 91 MDD y 17 de Logistics. Los contratos de F07/V1 ya están en web. En F09 los 7 contratos dirigidos aprobaron y siguen contados dentro de web. Las tres regresiones nuevas de Inventory se incorporaron a la suite estándar. Su repetición independiente aprobó 3/3 y sigue contada dentro de Inventory. Las 79 ejecuciones del tester también se solapan con la corrida fijada de Auth, CRM y Notification. [Validación V1](../../VALIDACION_V1.md#11-comparación-con-v0) · [Contratos dirigidos](logs/contracts.log) · [Regresión independiente](logs/inventory-regression.log)

Los dos reproductores diagnósticos se ejecutaron fuera de las suites estándar. CRM ejecutó una prueba aislada con salida 1 al evaluar la obligación de Idempotency-Key. La comprobación de cookies ejecutada por el agente devolvió 0 porque reprodujo el falso positivo previsto. Los dos resultados se clasifican como FALLIDO en el catálogo por la discrepancia con su oráculo. [CRM](logs/crm-key.log) · [Cookies](agente-tester.md#f09-qa-a01)

### Playwright

| Configuración | Casos registrados | Evidencia de inventario y ejecución anterior |
| --- | ---: | --- |
| accounts | 5 | [Listado F09](logs/playwright-accounts.log) · [Gate F08-C](../v1/cierre-08c/reanudacion/gate-retry-verification-accounts-browser.json) |
| phases-four-six | 4 | [Listado F09](logs/playwright-collections.log) · [Gate F08-C](../v1/cierre-08c/reanudacion/gate-retry-verification-phases-four-six-browser.json) |
| phases-seven | 6 | [Fuente](../../../../e2e/phases-seven/flows.spec.ts) · [Gate F08-C](../v1/cierre-08c/reanudacion/gate-retry-verification-phases-seven-browser.json). El listado F09 exigió la base aislada al importar el módulo. |
| principal | 7 | [Listado F09](logs/playwright-principal-list.log) · [Cierre 7/7 en F08-B](../v1/cierre-08b/README.md) |
| mdd-pick-pack | 3 | [Listado F09](logs/playwright-mdd-pick-pack-list.log) · [F05](../f05/README.md). Dos flujos ordinarios y un diagnóstico optativo de mutación. |

Se identificaron 25 declaraciones en cinco configuraciones. Playwright listó 19 y las seis de phases-seven se cotejaron con fuente y gate. No se ejecutaron casos de navegador en F09. Los intentos de colección iniciales y el error de prerrequisito tienen su código y log.

### Integración, certificación y regresiones

| Alcance | Referencia versionada | Reutilización en F09 |
| --- | --- | --- |
| Integración y certificación | [Certificador y runners](../../../../scripts/certify-release.mjs) · [Gate F08-C 13/13 y 15/15 Playwright](../v1/cierre-08c/reanudacion/gate-retry-official.json) | Resultados por paso, contratos y perfiles. Estabilidad de 30 min corresponde al gate de F08 sobre su árbol anterior. |
| M-01, F05 | [Caracterización, 409 y comparativa real](../f05/README.md) | 17 pruebas incluidas en Logistics, registros de navegador y mutación histórica. |
| M-03, F06 | [Siete casos reales, SQL y mutación](../f06/README.md) | Límites, reserva, replay, concurrencia y comprobación con SQL. |
| M-05, F07 | [Contrato, canales, estados de despliegue y DLQ](../f07/README.md) | Contrato de stock, autorización, duplicados, mensajes inválidos, reconexión y respaldo de snapshot. |
| V1, F08 | [Comparación V0/V1](../v1/MATRIZ_V0_V1.md) | Resultados y diferencias conservados por revisión. |
| F08-B | [Acuse de entrega y auditoría 11/11](../v1/cierre-08b/README.md) | Evidencia de regresión mantenida. |
| F08-C | [71 servicios, 7 contratos y 91 MDD](../v1/cierre-08c/reanudacion/ejecuciones.json) · [3/3 recuperación y restitución](../v1/cierre-08c/reanudacion/regression-after.json) | Las 71 y 7 son subconjuntos de suites locales. Las tres rondas reales y los pasos del gate tienen su propio denominador. |

## Entorno y reproducción

Windows, Node v25.0.0, npm 9.7.1. Se exportó fbd932c con Git y se copió únicamente el nuevo archivo de pruebas a la ubicación espejo. Se instalaron los once lockfiles desde caché con npm ci --offline --ignore-scripts --no-audit --no-fund. El entorno principal conservó su instalación preexistente. Los casos con dobles y loopback usaron solo datos sintéticos.

Desde una copia desechable de la revisión de F09, ejecutar el npm ci anterior en la raíz y en cada services/*-service con lockfile. Los comandos exactos, directorios relativos, códigos y logs están en [ejecuciones.json](ejecuciones.json). Para repetir los tres nuevos casos por separado:

```powershell
Set-Location services/inventory-service
node node_modules/vitest/vitest.mjs run test/order-cancelled.consumer.spec.ts --reporter=verbose
```

La reproducción negativa de CRM se copia solo a la suite desechable siguiendo el [registro de defectos](../../pruebas/REGISTRO_DEFECTOS.md#f09-crm-01). La evidencia de colección Playwright requiere archivos de fixture inertes que se usaron únicamente con --list. phases-seven consulta una base aislada al importarse y se deja con el inventario cotejado documentalmente.

Docker Desktop 29.9.3 respondió en desktop-linux con Compose 5.7.1. Se inspeccionaron 24 contenedores principales detenidos, 11 volúmenes, 22 redes principales y las 12 imágenes de aplicación. Las 12 etiquetas locales difieren de los IDs de imagen registrados en el gate validado. Se reutilizó la evidencia de 6ef0b35 y no se reconstruyeron imágenes ni se crearon contenedores, volúmenes o redes. C: pasó de 40,68 GB libres al inicio a 38,29 GB durante la campaña y 37,99 GB al cierre de observación. La revisión automática rechazó el borrado recursivo de la copia temporal. Se retiró por ruta literal el dotenv de integración con las credenciales sintéticas. La copia temporal con dependencias y fixtures de colección permanece fuera de Git.

Los logs de F09 conservan rutas relativas o el marcador <copia-f09> y códigos de salida. El registro del agente identifica su entorno independiente. No se versionaron datos privados, credenciales, archivos dotenv, capturas de ejecución o directorios de salida.
