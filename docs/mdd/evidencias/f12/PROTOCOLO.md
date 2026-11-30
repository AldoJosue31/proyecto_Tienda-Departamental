# Protocolo previo · Fase 12

## Versiones y comparación

Para cada caso se fijan estímulo, fixture, rol, configuración y oráculo. Equivalencia exige iguales códigos, mensajes, forma de salida, identidad relacional, estado, persistencia, historial, multiplicidad de efectos y resultados visibles. Aprobación de una suite solo certifica sus aserciones. Se distingue V0↔MDD en la evidencia histórica de paridad, V0↔V1 para efectos correctivos y V1↔V2 para el refactor.

Reutilizar el observador y comparador F11. Guardar ambas salidas sanitizadas derivadas del estímulo real y cotejar todos los campos. Alias consistentes para UUID y tiempos preservan relaciones y orden comprobado. El sufijo aleatorio de catálogo se conserva solo en el registro original sanitizado o se sustituye en el comparador según la regla F11. Para trazas asíncronas conservar conteos, estado, origen y revisión. Informar latencia separadamente sin borrar pérdida o errores. Documentar por caso cualquier diferencia o brecha.

## Selección y condiciones

- Usar la certificación original exacta de V0 (F01) y V1 (F08-C) para las aserciones del gate, registrar infraestructura y revisión de cada ejecución y evitar tratarlas como un diferencial en condiciones idénticas. Volver a ejecutar un conjunto común F10 con Playwright en los tres árboles. Ejecutar las suites de paquetes completas para V2, usar los resultados históricos exactos para V0 y V1 y sumar las ejecuciones comunes separadamente.
- Mantener ambos oráculos válidos de entrega. Registrar la presencia real del acuse tras el vaciado y cotejar con el mantenimiento documentado. Reusar la aserción de cookies corregida del harness F10. Preservar la sincronización de asignación antes de empaque.
- Agregar solo archivos de harness al árbol temporal. Usar Compose con puertos loopback F10, el mismo prefijo aislado 10.246 y las mismas imágenes base por ID en las tres corridas. Limpiar volúmenes, redes y contenedores del ensayo entre revisiones. Mantener 12 GiB libres como corte para iniciar o continuar compilaciones. Documentar si se reutiliza una imagen con contexto exacto.
- Capturar las pantallas con Chromium y los tamaños del harness F10. Conservar hashes originales y calcular diferencia de píxeles sin máscara. Interpretar diferencias dinámicas de hora, latencia y datos por separado, conservando la diferencia intencional del acuse.
- MDD solo en V1/V2. Ejecutar los cinco comandos en copias desechables, regenerar dos veces y cotejar huellas con Git. Pruebas de caracterización y evidencia histórica de los puntos efectivos de consumo por piloto. Mantener aparte las cuatro familias de mantenimiento, incluidas correcciones de pruebas.
- Una verificación obligatoria bloqueada queda abierta. RNF-09 conserva umbrales históricos y estado de aprobación. RNF-10 se dictamina con el alcance real de las comparaciones.
