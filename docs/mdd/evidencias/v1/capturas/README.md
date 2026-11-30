# Capturas de Fase 08

Las capturas provienen de Chromium 145.0.7632.6, escritorio de 1440 × 1000 CSS px, iluminación clara, idioma `es-MX` y contenidos de prueba sintéticos. La captura de página completa puede superar la altura del viewport. Corresponden al [árbol corregido](../ejecuciones.json) y al stack aislado del gate.

| Piloto | Escena | Comparación revisada |
| --- | --- | --- |
| M-01 | [Pick & Pack](m-01-pick-pack.png) · [V0](../../v0/capturas/m-01-pick-pack.png) | Tablero de tres estados, historial, detalle, asignación y mapa con teselas sintéticas. Coinciden estructura y controles. |
| M-03 | [Reabastecimiento](m-03-reabastecimiento.png) · [V0](../../v0/capturas/m-03-reabastecimiento.png) | Formulario de recepción y etiqueta de umbral inclusivo con 21 disponibles y punto de pedido 21. |
| M-05 | [Stock agotado después de ventas y reconexión](m-05-agotado-realtime.png) · [Tablero tras estabilizar el render](m-05-tablero-estable.png) · [V0](../../v0/capturas/m-05-agotado-realtime.png) | El tablero muestra Disponible 0, AGOTADO y conexión activa. La captura inmediata coincidió con el redibujado de gráficas. La toma complementaria comprobó el gráfico pintado y estable tras la medición, en el mismo stack y con el mismo SKU. [Resultado](../logs/dashboard-settled.log). |

El recorrido `principal` registró también las teselas reales de OpenStreetMap en [V0](m-01-mapa-real-v0.png) y [V1](m-01-mapa-real-v1.png), con posiciones de demostración. Ambas capturas se realizaron antes del fallo de aserción de la confirmación de entrega que documenta el [contraste](../principal-entrega-comparacion.json).

Los valores de fecha, hora, SKU y pedido proceden de los fixtures de cada corrida. Windows muestra la barra de desplazamiento en la comparación con F01. La comparación visual de F08 se limita a estas escenas. El cotejo completo V0/V1/V2 corresponde a F12.
