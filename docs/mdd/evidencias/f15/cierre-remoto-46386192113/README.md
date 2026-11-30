# Cierre documental de certificación remota F15

**Revisión certificada** `652828a58ecb65ae5a972205dad1b18832dbe939`, árbol `9b9c3a662d231a5408ce4634a5da9052cc51ec58`, rama `entrega/mdd-f15-publica`. GitHub registró el intento 1 de `Application checks` el 30 de noviembre de 2026 mediante `workflow_dispatch`, con estado `completed`, conclusión `success`, 14/14 jobs y duración de 51 min 18 s (08:57:55–09:49:13 UTC). El commit documental posterior parte directamente de ese SHA. [Ejecución](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113) · [Metadatos y resultados verificados](verificacion-remota.json)

Se cotejaron por separado la ejecución, sus jobs y el artefacto `release-verification` (ID `15363743808`) con la API de GitHub. El ZIP descargado por ID mide 22.734 bytes y coincide con el SHA-256 publicado `af8af0cd25095a72f3b0da09a27f136962cc096fa929e3fad15eca9a4616fb42`. Sus 17 archivos coincidieron byte a byte con la descarga por nombre. El reporte del gate contiene el SHA certificado, los 14 comandos aprobados y `stabilityIncluded: true`. La huella del certificador coincide con el blob de esa revisión. El workflow retiró los reportes históricos del checkout del runner y exigió que el SHA del reporte coincidiera con `GITHUB_SHA`. [Artefacto en GitHub](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113/artifacts/15363743808) · [Gate de integración](reportes/verification-ci-gate.json)

## Métricas del runner de integración

- **Estabilidad de lectura.** 1.800.005 ms medidos (30 min y 5 ms) y 1.800.060 ms para el comando completo según el gate. Hubo 180 rondas separadas por un intervalo objetivo de 10 s, con cinco solicitudes concurrentes al gateway y una solicitud web por ronda. Las 1.080 respuestas fueron HTTP 200 y se registraron cero errores.
- **Latencia de lectura.** Mínimo 4 ms, mediana 16 ms, p95 30 ms, p99 41 ms y máximo 82 ms. Percentiles de rango más próximo, recalculados sobre las 1.080 muestras con índice `ceil(N × p) − 1`, donde `p` es la fracción.
- **Salud.** 30 muestreos de los 24 contenedores. Todos aprobaron la comprobación de imagen, ejecución y salud cuando estaba definida. Pricing ya tenía un reinicio en el primer muestreo y el contador se mantuvo en uno. Un control anterior del mismo gate comprobó expresamente la recuperación de Pricing tras una caída.
- **Inventario hasta el Dashboard.** 12 ventas sintéticas en un navegador, p95 1.921 ms frente a la meta propuesta de 3.000 ms y recuperación del snapshot tras reconexión. Esta serie mide desde el inicio de la solicitud de venta hasta el saldo disponible visible. [Estabilidad](reportes/verification-stability.json) · [Pricing](reportes/verification-close-first-three.json) · [Latencia de inventario](reportes/verification-inventory-browser-latency.json)

| Ruta medida | Solicitudes | Errores | Mín. (ms) | p50 (ms) | p95 (ms) | p99 (ms) | Máx. (ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/products?search=azul` | 180 | 0 | 5 | 16 | 41 | 52 | 82 |
| `/products?pageSize=20` | 180 | 0 | 4 | 15 | 27 | 48 | 78 |
| `/inventory/branches/{fixture}` | 180 | 0 | 10 | 18 | 31 | 43 | 43 |
| `/shipments` | 180 | 0 | 9 | 16 | 26 | 39 | 40 |
| `/analytics/sales/by-branch?period=today` | 180 | 0 | 9 | 17 | 34 | 38 | 39 |
| `web/catalog` | 180 | 0 | 7 | 9 | 14 | 23 | 24 |

La carga corresponde a lecturas del stack desechable en Ubuntu 24.04 con Chromium para el escenario de inventario. La disponibilidad sostenida, la retención efectiva y el RPO/RTO coordinado quedan fuera de ese ensayo. Se registraron 11/11 grafos de producción con cero hallazgos en esa consulta. El aviso de herramientas de desarrollo y las advertencias de Actions sobre el runtime Node.js 20 se mantienen como observaciones. [Dependencias](reportes/verification-dependency-security.json) · [Anotaciones del run](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113#annotations)

## Ejecuciones de pruebas por revisión

| Evidencia | Resultado |
| --- | --- |
| Suites de paquetes en CI remoto | 495 aprobadas, 234 Vitest web + 9 Node web + 252 Vitest de diez servicios. |
| Job MDD en CI remoto | 91 aprobadas. Los logs de `mdd` y `web` muestran los mismos cuatro archivos MDD con 31, 21, 23 y 16 casos. Las 91 ya están incluidas en las 234 de web. Contando la repetición, hubo 586 ejecuciones de casos en los jobs de suites. |
| Playwright en integración remota | 15/15, distribuidas en cuentas (5), fases cuatro a seis (4) y fase siete (6). Se ejecutaron dentro de tres de los 14 controles de integración. |
| F12 en V2 histórica `8495031` | 481/481 de paquetes, 226 Vitest web + 9 Node + 246 servicios, incluidas 91 MDD. Su gate local aprobó 13/13, con la estabilidad de 30 minutos omitida. |

Los 14 jobs, los 14 controles integrados, los casos de navegador y las muestras de carga tienen denominadores propios. [Desglose y huellas](verificacion-remota.json) · [Cuentas](reportes/verification-accounts-browser.json) · [Fases cuatro a seis](reportes/verification-phases-four-six-browser.json) · [Fase siete](reportes/verification-phases-seven-browser.json) · [Regresión histórica](../../../RESULTADOS_REGRESION.md)

## Privacidad y custodia

La publicación incorpora exclusivamente los 17 JSON del artefacto revisados y los metadatos resumidos. El gate conserva sus bytes originales. Se eliminó el identificador de la campaña de cuentas, se sustituyó el UUID de la sucursal sintética por `{fixture}` en las 180 muestras afectadas y se redujo la auditoría de runtime a resultados permitidos, sin URLs y orígenes internos, IDs de correlación, redes ni metadatos de creación de contenedores. Se conservaron los códigos HTTP, conteos, tiempos, resultados y huellas de imagen. Se revisaron campos y cadenas por rutas personales, correos, credenciales, tokens, IP, UUID y URLs ajenas a GitHub. El ZIP original y los logs del runner se excluyeron del commit público. El inventario conserva las huellas SHA-256 de cada original y cada copia pública. [Inventario de integridad](verificacion-remota.json)

## Aplicabilidad al expediente

**F15-01 y F15-02 resueltos** para la revisión pública certificada. El intento anterior `46384615129` conserva su fallo de infraestructura y sus propios resultados. Los expedientes F12, F13, F13-B y la auditoría F15 conservan los dictámenes de sus cortes. El resultado vigente del producto sigue **BLOQUEADO POR FALTA DE EVIDENCIA** por los controles obligatorios abiertos de RNF-09 y RNF-10. La **aprobación humana está PENDIENTE**. [Intento anterior](../../../QUALITY_GATE.md#compatibilidad-del-runner-de-integración) · [Acta vigente](../../../ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) · [Matriz académica](../../../MATRIZ_CUMPLIMIENTO.md#cierre-documental-de-certificación-remota-f15)
