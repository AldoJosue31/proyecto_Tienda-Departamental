# Evidencias y reproducción de F11

[Informe](../../refactorizacion/INFORME_REFACTORIZACION.md) · [Diseño previo](diseno-previo.md) · [Encargo recibido](prompt-recibido.md)

## Identidad y herramientas

Base de fase `c47d84fd828f8c4831e02a33a0fcad16fcce74c8`, árbol `8337ea676ffbd4eba5704269fb092d3d160d04e9`. V1 funcional `6ef0b35b661edf74b1cd680c79945353890cba2f`, árbol `1345a9df168f24b43b316b7cb694c40f8d876802`. V2 candidata `8495031c2620f4800839f443d1347218b335cce1`, árbol `6d4c2eae538c98ee1b4f11719f6ba322d2621b71`. La base de fase añade siete archivos de prueba, 12 documentos y 561 archivos de evidencia respecto a V1. La compilación aislada inicial usa `git archive` de la base F10, con finales LF. Las comprobaciones locales de V1 añaden solo el [archivo de caracterización](../../../../services/logistics-service/test/shipment-response-characterization.test.ts).

Windows PowerShell, Node 25.0.0 y npm 9.7.1 en host. TypeScript 5.9.3, ESLint 9.39.5 y Vitest 3.2.7 en Logistics. Vitest 4.1.11 y Playwright 1.58.2 en raíz. Chromium 145.0.7632.6. Versiones aplicables cotejadas con los locks locales. Docker Engine 29.9.3 y Compose 5.7.1. Las imágenes usan Node 22 en la aplicación.

## Ensayo local y métricas

Desde la raíz, conservar los locks e instalar las dependencias raíz y de Logistics si faltan. En la copia de V1 copiar solo la caracterización nueva y los auxiliares de este expediente. Ejecutar `./docs/mdd/evidencias/f11/verificar-local.ps1 v1`. Repetir sobre la revisión candidata con el argumento `v2`. Los JSON de salida enumeran directorios de trabajo, comandos y códigos. `node docs/mdd/evidencias/f11/medir.cjs <sha>` usa la API de TypeScript del servicio e inspecciona los blobs exactos de las dos rutas definidas. También admite el árbol de trabajo sin argumento. [Ejecuciones V1](v1-local.json) · [Ejecuciones V2](v2-local.json) · [Métricas V1](v1-metricas.json) · [Métricas V2](v2-metricas.json).

## Stack aislado y comparación dirigida

1. Exportar F10 con `git archive` a un directorio temporal nuevo y disponer allí de dependencias raíz del lock y Chromium. Añadir `observar.mjs` y `verificar-integracion.ps1` en su ruta relativa. Confirmar que `departamental-five-phases` no tiene recursos, que están libres los puertos loopback del overlay y que las subredes son exclusivas. El preflight de F11 usó el prefijo `10.246` y verificó el espacio antes de construir.
2. En la copia ejecutar `node scripts/setup-integration.mjs`. Ajustar `DATA_NETWORK_PREFIX=10.246` y `RABBITMQ_HOSTNAME=mdd-f11-rabbit` solo en `.env.integration` desechable. Usar la invocación de Compose de abajo con los archivos del repo. Validar configuración en modo silencioso. Fijar las mismas imágenes de soporte para ambas revisiones. F11 construyó desde V1 las dependencias necesarias de Web y reutilizó bases, broker, Redis y Mailpit del motor local.
3. Arrancar `aplicacion-web` y `smtp-capture` con `up -d --no-build --pull never --wait --wait-timeout 270`. Ejecutar `./docs/mdd/evidencias/f11/verificar-integracion.ps1 -OutputDirectory <ruta-V1>`. El preparador usa el mismo escenario sintético de F10 y los mismos dos casos sin cambios de expectativas.
4. Ejecutar `down --volumes` con el mismo proyecto aislado para comenzar V2 con el mismo estado inicial. Sustituir únicamente los dos archivos de producción de Logistics por los blobs de V2. Construir exclusivamente `servicio-logistica`, arrancar los mismos servicios y repetir el mismo ejecutor con otra ruta de evidencia.
5. Comparar `node docs/mdd/evidencias/f11/comparar.cjs <ruta-V1> <ruta-V2>`. El comparador exige dos casos aprobados en cada navegador y compara campo por campo los cuerpos y efectos seleccionados. Retirar únicamente los volúmenes, redes, contenedores y etiquetas propios del proyecto temporal y cotejar los recursos principales.

```powershell
$compose = @('-p','departamental-five-phases','--env-file','.env.integration','-f','compose.yaml','-f','compose.integration.yaml')
docker compose @compose config --quiet
docker compose @compose build servicio-logistica servicio-inventario servicio-tiempo-real servicio-autenticacion servicio-catalogo servicio-precios servicio-pedidos servicio-analitica servicio-clientes pasarela-api aplicacion-web
docker compose @compose up -d --no-build --pull never --wait --wait-timeout 270 aplicacion-web smtp-capture
```

El observador contrasta HTTP y SQL en cada revisión antes de emitir datos. Sustituye UUID y fechas ISO generadas por alias consistentes, y elimina el sufijo aleatorio de nombre del fixture. Catalog devuelve el SKU en mayúsculas, por lo que el comparador reemplaza exclusivamente el bloque aleatorio de ocho hexadecimales del SKU generado por ese fixture. Conserva identidad relacional, igualdad de fechas compartidas, orden del historial, presencia de hitos, payloads, coordenadas y nulos. La salida de Playwright conserva estados y títulos, con duraciones como metadatos. Los logs crudos de errores, archivos de entorno, cookies y estados de sesión quedan fuera del expediente.

Los dos recorridos y el observador aprobaron en cada revisión. El contraste comparó 219 valores. El inventario de ejecución registró 22 contenedores por stack, con Logistics como único cambio de imagen. Se verificó la retirada de todos los recursos Docker propios. La revisión automática del host rechazó la eliminación recursiva de la copia desechable por política. Se retiraron individualmente sus dos archivos privados de configuración y fixture. [V1](v1/browser.json) · [V2](v2/browser.json) · [Comparación](equivalencia.json) · [Docker](docker.json)
