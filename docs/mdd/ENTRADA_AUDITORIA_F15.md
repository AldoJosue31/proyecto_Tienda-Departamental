# Entrada para la auditoría independiente de F15

F14 entrega documentación y conserva el dictamen técnico consolidado **BLOQUEADO POR FALTA DE EVIDENCIA** con aprobación humana **PENDIENTE**. La revisión independiente de F15 queda pendiente de autorización. Empezar por el [informe académico](INFORME_FINAL.md), el [índice](INDICE_EVIDENCIAS.md) y el [acta vigente](ACTA_CONTROL_CALIDAD.md#reevaluación-f13-b).

## Revisiones y comprobaciones de identidad

| Revisión | Árbol Git | Uso en la auditoría |
| --- | --- | --- |
| `fc297e3` | `abf1f8b5b6d6940bf5f6999b59a99a5a15783437` | V0 y línea base F01. |
| `9236355` | `f2c576d69df7752fe175dbeb5cd6c1995d6563fe` | Candidato MDD anterior al mantenimiento. |
| `6ef0b35` | `1345a9df168f24b43b316b7cb694c40f8d876802` | V1 validada en F08-C. |
| `8495031` | `6d4c2eae538c98ee1b4f11719f6ba322d2621b71` | V2 histórica de F11/F12. |
| `de7165d` | `ac91e7ba0f24feb8aa478b00e3a9fa1bb797b79d` | Expediente documental de la regresión histórica. |
| `ee851df` | `6fc58e31adfd311cff1384549c1b6476169c1fad` | Implementación de CI y Quality Gate. |
| `2916b7a` | `a3024ad7a8eca120253f9af84188d4df07a85f6f` | Cierre F13 con rechazo histórico. |
| `aa2de15` | `0e1972eb6f2403e0d2a8e0319d2d77a24e86a0b0` | Corrección funcional de CRM. |
| `ffd2687` | `9f3432e4aaa6d5d5f1d1677ee6aa8ea02c0efb42` | Revisión verificada en mantenimiento. |
| `0fc406b` | `a374ea006e878a209e65cf6c4049fdcd374b88d9` | Expediente F13-B y base de F14. |

Comprobar cada árbol con `git rev-parse "<sha>^{tree}"`. Examinar el rango `0fc406b..feature/mdd-fase-14-documentacion` con `git diff --name-status`. Cotejar el diff entre `2916b7a` y `ffd2687`, que debe mostrar las dos fronteras de creación de campañas y sus dos pruebas. Para V1 y F10, contrastar contenido productivo y cherry-picks pues corresponden a ramas de distinta ascendencia. [Identidades F12](evidencias/f12/revisiones.json) · [Identidades F13](evidencias/f13/revisiones.json) · [F13-B](evidencias/f13/cierre-13b/README.md)

## Verificación prioritaria

1. Seguir RF-14, RF-10 y RF-13 a los tres PIM, PSM, cuatro módulos, consumidores y mutaciones. Cotejar los siete hashes canónicos y el alcance histórico de las pruebas de runtime. [Trazabilidad](MATRIZ_TRAZABILIDAD.md) · [Evidencias](INDICE_EVIDENCIAS.md)
2. Revisar los 53 casos F09, los encuadres del subagente real y los once perfiles F10. Los 79 casos del agente se reconfirmaron con locks y se contabilizan una vez en la campaña. [Tester](pruebas/INFORME_AGENTE_TESTER.md) · [Simulación](pruebas/SIMULACION_USUARIOS.md)
3. Cotejar `3770cac` y V2 para el refactor, 219 valores F11 y 233 F12. Los 481 casos incluyen el subconjunto MDD. El gate de 13 pasos de F12 omite estabilidad de 30 minutos. Los 14 pasos remotos corresponden a una ejecución diferente, pendiente. [Refactor](refactorizacion/INFORME_REFACTORIZACION.md) · [Regresión](RESULTADOS_REGRESION.md) · [Quality Gate](QUALITY_GATE.md)
4. Verificar el fallo histórico CRM y sus regresiones obligatorias en las dos fronteras. El resultado QG-CR-01 corresponde a `ffd2687`. Los dos verificadores de certificación que llaman la frontera modificada requieren evidencia integrada de esa revisión. [Reevaluación](MATRIZ_CONTROL_CALIDAD.md#reevaluación-f13-b) · [Prueba PostgreSQL](evidencias/f13/cierre-13b/postgres.json)
5. Cotejar alcance y tratamiento de los riesgos de publicación con la decisión humana. [Revisión de publicación](REVISION_PUBLICACION.md)

## Puntos que podrían leerse como contradicciones

- **V1 14/14 o 13/13.** El candidato F08 obtuvo 14/14 con su protocolo. V1 exacta reconfirmó 13/13 en F08-C tras el 12/13 inicial. Revisar revisión, parámetros y pasos de cada corrida.
- **V2 validada, V2 rechazada y mantenimiento bloqueado.** F12 valida regresión, F13 rechaza por un contrato y F13-B aprueba dicho criterio con evidencia dirigida. El mantenimiento queda bloqueado por evidencia aún faltante.
- **Dos resultados sobre HTTP 409 en Pick & Pack.** El caso de versión anterior a la confirmación se estabilizó en el guion. La mutación PP-T02 provoca otra respuesta 409 por transición inválida con versión vigente. La ventana interactiva sigue abierta.
- **Equivalencia observada y RNF-10 parcial.** Los 233 valores y cinco pares exactos de capturas acreditan la muestra. Sigue pendiente determinar y acreditar el criterio visual integral.
- **11/11 en producción y hallazgos de desarrollo.** Se evaluaron grafos y alcances distintos. Cotejar también fecha y vigencia de la asesoría de dependencias.

La certificación integrada del mantenimiento, GitHub Actions remoto, RNF-09 y RNF-10, el riesgo interactivo de Pick & Pack y el seguimiento de desarrollo permanecen en el [acta y matriz](MATRIZ_CONTROL_CALIDAD.md#reevaluación-f13-b). Registrar cualquier acreditación posterior por SHA, alcance, condiciones y decisión humana.
