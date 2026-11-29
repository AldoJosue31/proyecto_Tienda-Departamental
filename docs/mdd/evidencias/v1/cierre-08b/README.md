# Cierre dirigido · Fase 08-B

[Informe y dictamen](../../../VALIDACION_V1.md#20-cierre-dirigido--fase-08-b) · [Comandos y revisiones](ejecuciones.json) · [Inventario de auditoría](auditoria.json) · [Limpieza del host](limpieza.md).

La ejecución partió de una exportación Git del commit de mantenimiento `33afcb6c275a9d9f88ca30ebbc2090575058d413` y del árbol `9a954a634c5e92c7a3c478154c19a636d89379e0`. La rama MDD original conserva el punto de control `9236355`, que materializa el árbol evaluado en F08. V0 conserva su referencia `fc297e3`. Las mediciones de estabilidad de F08 siguen identificadas con su árbol original.

## Reproducción

1. Exportar la revisión a un directorio desechable `run` y ejecutar `npm ci --no-audit --no-fund` en web y los diez servicios. El [registro](ejecuciones.json) conserva los comandos de host.
2. Para reproducir el desmontaje, copiar [el auxiliar](reproduccion/reproducir-reparto.mjs.txt) a `run/reproduce-courier.mjs` dentro de la exportación y ejecutar `node run/reproduce-courier.mjs <repo> <SHA> <salida>`. Usa el componente exacto de Git, Chromium con respuestas HTTP simuladas y un servidor de loopback con puerto efímero. El [resultado](reproduccion-antes.json) separa esta prueba del E2E real.
3. Generar las credenciales de la integración con `node scripts/setup-integration.mjs` y configurar los overlays de [imágenes](reproduccion/imagenes.yaml) y [subredes](reproduccion/subredes.yaml) en `run/images.yaml` y `run/subnets.yaml`. Validar ausencia de proyectos, propiedad de recursos, redes y puertos antes de construir y arrancar. Usar el proyecto `departamental-five-phases` requerido por los runners.
4. Ejecutar `node scripts/audit-release-dependencies.mjs` y `npm run certify:release -- --skip-stability`. El [lanzador](reproduccion/navegador.ps1.txt) espera la compilación local de los servicios y guarda los códigos y la identidad de los contenedores.
5. El mismo lanzador retira el stack de integración y prepara la serie `principal` en un proyecto y volúmenes nuevos. Reutiliza las imágenes de la revisión y el [auxiliar previo](../reproduccion/principal.mjs.txt) para los endpoints de loopback 3106, 28005 y 18026. Corre la suite serial completa en un solo comando y consulta en SQL el estado y la versión de la entrega sintética.
6. Retirar los recursos de los dos proyectos con sus prefijos Compose y luego retirar únicamente sus etiquetas de imagen. [Comprobación de aislamiento](cotejo-docker.json).

El primer gate se detuvo al esperar la restitución de stock tras reiniciar RabbitMQ. La repetición ejecutó el mismo [paso API y su navegador](reproduccion/gate-dirigido.ps1.txt) en volúmenes nuevos. La [reconfirmación](reproduccion/gate-reconfirmacion.ps1.txt) ejecuta la secuencia oficial completa sin la ventana de estabilidad, con los mismos artefactos y configuraciones. El expediente conserva cada corrida por separado.
