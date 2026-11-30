# Guía de demostración académica

Utilizar 18 minutos como base, ajustables al tiempo autorizado. Abrir previamente el [informe](INFORME_FINAL.md) y el [índice](INDICE_EVIDENCIAS.md). Identificar en pantalla el SHA de cada entorno. Una visita en vivo a la revisión de mantenimiento es una demostración didáctica y tiene su propio alcance. Los resultados certificados que se muestran tienen revisión y fase identificadas.

| Tiempo | Tema | A · Aplicación en vivo | B · Evidencia local sin infraestructura |
| --- | --- | --- | --- |
| 0–2 min | Aplicación original y arquitectura | Mostrar catálogo, roles y relación web → Kong → servicios. | Abrir [casos de uso](../../models/uml/casos-de-uso/UC-01-general.svg) y [componentes](../../models/uml/componentes/ARQ-01-componentes.svg). |
| 2–5 min | PIM, PSM, generación | Mostrar un PIM, el PSM y el TypeScript para PP-T02. Correr los comandos que quepan en el tiempo conforme al bloque siguiente. | Comparar los mismos archivos en el editor y abrir [registro de F04](INFRAESTRUCTURA_MDD.md) y [huellas V2](evidencias/f12/v2/local/mdd-initial.txt). |
| 5–8 min | M-01 · Pick & Pack | ADMIN asigna el envío sintético. Esperar el estado actualizado. EMPLOYEE empaca y despacha. | Mostrar [estados](../../models/uml/estados/M-01-pick-pack.svg), [tablero USR-07](evidencias/simulacion-usuarios/USR-07/vista.png) y [mutación de PP-T02](evidencias/f05/resultado.json). |
| 8–10 min | M-03 · Inventory | Con EMPLOYEE registrar una recepción en un SKU sintético y fijar el umbral igual al disponible. Observar Reabastecer. | Mostrar [clases](../../models/uml/clases/M-03-inventario.svg), [captura USR-06](evidencias/simulacion-usuarios/USR-06/reabastecimiento.png) y [comparación SQL/TS](PILOTO_M03_INVENTORY.md). |
| 10–12 min | M-05 · RabbitMQ y Realtime | Abrir Dashboard con ADMIN en otro contexto antes del movimiento. Observar la actualización de la misma variante sin recargar. | Mostrar [secuencia](../../models/uml/secuencia/SEQ-06-inventory-rabbitmq-realtime.svg), [efectos USR-10](evidencias/simulacion-usuarios/USR-10/efectos.json) y [mutación del binding](evidencias/f07/mutated.json). |
| 12–14 min | Pruebas, agentes y simulación | Mostrar el caso formal PP-02 y su evidencia. Explicar el trabajo delegado en F09 y el alcance de Playwright. | Abrir [catálogo](pruebas/CATALOGO_CASOS_PRUEBA.md), [prompt delegado](evidencias/f09/prompt-delegado.md), [once consignas](evidencias/simulacion-usuarios/prompts-perfiles.md) y [resultados](pruebas/SIMULACION_USUARIOS.md). |
| 14–16 min | Versiones y refactorización | Mostrar el diff de Logistics, la caracterización previa y el antes/después del acuse. | Abrir [sección 21 del informe](INFORME_FINAL.md#21-comparación-v0-candidato-v1-v2-y-mantenimiento), [métricas](refactorizacion/INFORME_REFACTORIZACION.md) y comparar [V0](evidencias/f12/v0/perfiles/USR-08/vista.png) y [V2](evidencias/f12/v2/perfiles/USR-08/vista.png). |
| 16–18 min | Quality Gate y conclusión | Mostrar el job MDD y sus dependencias en el YAML. Cerrar con los efectos demostrados y los criterios pendientes. | Abrir [Quality Gate](QUALITY_GATE.md), [gate local V2](evidencias/f12/v2/gate.json) y [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md). |

Para 15 minutos, sintetizar arquitectura, mostrar un único PIM en pantalla y usar los expedientes para las tres mutaciones. Para 20 minutos, reservar dos minutos para preguntas.

## Modalidad A · preparación y comandos

Usar un checkout identificado y una instalación de demostración con datos sintéticos. Clonar la [rama de entrega académica](../../README.md#proyecto-académico-de-desarrollo-basado-en-modelos), registrar su SHA, seguir la instalación local, comprobar salud de web, gateway y Mailpit, y confirmar disponibilidad de un producto con stock y un pedido online preparado para asignar. Usar sesiones distintas para ADMIN y EMPLOYEE. Preparar el Dashboard antes del último movimiento de Inventory. Si falta un estado previo o falla el entorno, abrir la evidencia de la fila correspondiente y conservar la delimitación entre sesión en vivo y ejecución archivada.

Con Node 22 y dependencias de raíz fijadas mediante `npm ci`, mostrar `validate` y `check` primero. Reservar las escrituras para una copia de trabajo de demostración. Explicar los comandos que queden fuera del tiempo con sus resultados históricos.

```sh
npm run mdd:validate
npm run mdd:check
npm run mdd:transform
npm run mdd:generate
npm run mdd:test
```

Mostrar en el editor los cuatro módulos y los adaptadores referenciados por [los pilotos](INFORME_FINAL.md#16-integración-de-los-tres-pilotos-mdd). Mostrar el [contraste archivado](refactorizacion/INFORME_REFACTORIZACION.md). Con acceso al expediente original, comparar la caracterización y el refactor mediante `git show 3770cac --stat` y `git show 8495031 -- services/logistics-service/src/shipments`. [Acceso al expediente](PROCEDENCIA_ENTREGA_PUBLICA.md#consulta-autorizada-del-expediente-original) Los guiones de regresión y certificación usan el entorno aislado de sus protocolos. Conservar logs, credenciales y cookies de la sesión fuera de la proyección. [Comprobaciones del proyecto](../../README.md#verificaciones-de-código) · [Simulación reproducible](evidencias/simulacion-usuarios/README.md)

## Modalidad B · preparación sin red

Tener la copia de entrega disponible localmente. Abrir SVG y PNG desde sus archivos y visualizar JSON, YAML y TS con un editor. El flujo de transformación está también descrito en las secciones 13–16 del informe, para visores Markdown sin Mermaid. Mostrar un resultado normal y uno negativo en cada piloto mediante los archivos existentes. Cerrar mostrando los criterios pendientes y la evidencia específica de CRM. Esta modalidad presenta los resultados archivados con sus SHA y reproduce el razonamiento de verificación sin arrancar el sistema.

## Preguntas probables

| Pregunta | Respuesta para la exposición |
| --- | --- |
| ¿Qué desarrolló el trabajo académico? | Integró tres cadenas ejecutables sobre una tienda preexistente y documentó validación, regresión y control de calidad. [Alcance](INFORME_FINAL.md#7-alcance) |
| ¿Qué convierte el trabajo en MDD? | Cambios de PIM regeneraron PSM y TS y modificaron HTTP/persistencia, outbox y topología real. [Pilotos](INFORME_FINAL.md#16-integración-de-los-tres-pilotos-mdd) |
| ¿Cómo se detecta la deriva? | Se derivan dos veces las siete salidas y se cotejan sus bytes con el inventario versionado. [Infraestructura](INFRAESTRUCTURA_MDD.md) |
| ¿Once perfiles equivalen a once agentes o pruebas? | Son once recorridos sintéticos acreditados con ocho casos Playwright y cinco controles de cookies. F09 sí registra al subagente real `/root/tester`. [Atribución](PROMPTS.md#p-mdd-09--agente-tester-y-casos-formales) |
| ¿V0, V1 y V2 se comportan igual? | Los oráculos comparados delimitan la afirmación. V1/V2 coincidieron en 233 valores. El acuse mejora respecto a V0 y las capturas tienen comparaciones y límites propios. [Regresión](RESULTADOS_REGRESION.md) |
| ¿La revisión está aprobada para entrega? | La candidata pública aprobó la certificación remota. RNF-09 y RNF-10 conservan obligaciones abiertas y la aprobación humana está pendiente. [Acta vigente](ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) |

## Preparación restante para la exposición

1. Completar la portada del informe y preparar los enlaces al SHA certificado, al commit documental, al run y a los reportes. Identificar el SHA al presentar cualquier evidencia.
2. Abrir los tres pilotos, sus oráculos y capturas, el diferencial histórico V1/V2 y el acta vigente. Tener la copia de los anexos disponible sin red.
3. Mostrar por separado las 481 pruebas de V2, las 495 de paquetes en CI, la repetición de 91 MDD, los 15 casos Playwright y el ensayo de 30 minutos. Cerrar con AC-10 y AC-12 parciales, RNF-09 y RNF-10 parciales y aprobación humana pendiente.
4. Si se elige la modalidad en vivo, queda pendiente un ensayo integral de instalación y recorrido desde una copia limpia con fixtures y sesiones separadas. La modalidad documental dispone de evidencias archivadas. [Expediente remoto](evidencias/f15/cierre-remoto-46386192113/README.md)
