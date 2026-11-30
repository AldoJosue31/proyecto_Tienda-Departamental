# Infraestructura MDD · Fase 04

La cadena ejecutable valida tres PIM editables, los convierte en tres PSM autónomos y emite cuatro módulos TypeScript privados de sus paquetes. F05, F06 y F07 tienen puntos de integración independientes. La [especificación de F03](ARQUITECTURA_MDD.md) define los vocabularios, mapeos y contratos de referencia.

## Modelos y transformaciones

Los metamodelos usan objetos Zod 4 cerrados, tuplas, vocabularios y tipos inferidos. Las comprobaciones semánticas validan cardinalidades y relaciones después de la forma. Cada M2M acepta únicamente un PIM válido, aplica el perfil correspondiente y verifica el PSM y la cobertura de IDs. Cada M2T valida y consume solo su PSM. Los transformadores trabajan en memoria y el CLI controla los archivos.

| Piloto | Vocabulario y restricciones | PIM editable → PSM generado | Código y fase de integración |
| --- | --- | --- | --- |
| M-01 · RF-14 | Cinco estados, terminales, guardias ordenadas, PP-T01–06, destinos, hitos y fronteras. El PSM materializa la tabla total de `ShipmentStatus` y los opcodes de guardia. | [Metamodelo](../../models/metamodels/M-01.ts) · [PIM](../../models/pim/M-01.json) · [M2M](../../models/transformations/M-01.m2m.ts) · [PSM](../../models/psm/M-01.json) · [M2T](../../models/transformations/M-01.m2t.ts) | [Política de Logistics](../../services/logistics-service/src/generated/pick-pack.generated.ts) · F05 |
| M-03 · RF-10 | Clave variante/sucursal, saldo, nulabilidad, rangos de enteros seguros, estados de reserva e INV-01–07. El PSM resuelve columnas, operadores, límites de DTO y controles externos. | [Metamodelo](../../models/metamodels/M-03.ts) · [PIM](../../models/pim/M-03.json) · [M2M](../../models/transformations/M-03.m2m.ts) · [PSM](../../models/psm/M-03.json) · [M2T](../../models/transformations/M-03.m2t.ts) | [Cálculos y límites de Inventory](../../services/inventory-service/src/generated/stock-rules.generated.ts) · F06 |
| M-05 · RF-13 | Propietario y lector del evento, contrato versionado, siete trazas EVT, opciones compatibles, claves exactas y límite AMQP de 255 bytes para el nombre derivado más largo. El PSM resuelve sobre, publicación, exchanges, colas, bindings y proyección. | [Metamodelo](../../models/metamodels/M-05.ts) · [PIM](../../models/pim/M-05.json) · [M2M](../../models/transformations/M-05.m2m.ts) · [PSM](../../models/psm/M-05.json) · [M2T](../../models/transformations/M-05.m2t.ts) | [Contrato de publicación](../../services/inventory-service/src/generated/stock-event.generated.ts) · [Binding de Realtime](../../services/realtime-service/src/generated/stock-binding.generated.ts) · F07 |

Los tres PIM proceden de los ejemplos de §8. Las pruebas también leen los tres PSM de esa sección como resultados esperados independientes. En M-03 la lista `checks["INV-02"]` representa un conjunto. Se aplica el orden ascendente exigido en §9 a sus cuatro elementos y se conserva su contenido.

Los PSM usan claves ordenadas recursivamente y colecciones de conjunto en orden canónico. Las tuplas y las guardias conservan su orden funcional. JSON y TS usan UTF-8, LF y una sola LF final. Los módulos incluyen origen, advertencia y referencias de trazabilidad. Las reglas LF están circunscritas a los PSM y las cuatro salidas. [Formato de salida](ARQUITECTURA_MDD.md#9-reglas-de-transformación-m2t) · [Atributos Git](../../.gitattributes)

## Reproducción

Desde la raíz Git `web/`, usar las dependencias del lock raíz. En una copia nueva se instalan con `npm ci`. Para revisar un checkout, ejecutar `validate`, `check` y `test` antes de regenerar. Tras editar un PIM, ejecutar la secuencia completa de la tabla en orden.

| Comando | Efecto |
| --- | --- |
| `npm run mdd:validate` | Valida los tres PIM y los PSM conocidos presentes. Acepta una copia inicial con solo los PIM y señala PSM fuera de catálogo. |
| `npm run mdd:transform` | Lee los PIM y publica los tres PSM después de validar el lote y sus trazas. |
| `npm run mdd:generate` | Lee los tres PSM independientemente de los PIM y publica los cuatro módulos de su catálogo. |
| `npm run mdd:check` | Ejecuta en memoria dos cadenas completas desde PIM y compara los siete resultados con el inventario en disco. Reporta `missing`, `changed`, `extra` y diferencias entre las dos derivaciones. Imprime huellas SHA-256 sin escribir en el árbol. |
| `npm run mdd:test` | Ejecuta los cuatro archivos Vitest de MDD y el typecheck dedicado de los contratos y del generador. |

Para validación y escritura, cero indica éxito, dos indica entrada o mapeo inválidos y tres indica error de E/S, propiedad o bloqueo. En `check`, uno indica deriva o dos derivaciones distintas. Los diagnósticos de entrada identifican comando, piloto, ruta relativa, puntero JSON y código. El código de salida de `mdd:test` proviene de Vitest o TypeScript.

El catálogo fija los siete destinos. Los escritores comprueban marca de propiedad en los TS existentes, rechazan enlaces en la ruta y conservan destinos idénticos. Preparan temporales hermanos y copias de recuperación antes de renombrar. Un lock en el temporal del sistema serializa `transform`, `generate` y `check` por raíz física. Los lotes se restauran ante un fallo de reemplazo manejable. Después de una interrupción abrupta, verificar que el PID del lock terminó, conservar cualquier copia útil, liberar ese lock, recuperar los artefactos desde Git o regenerar ambas etapas y ejecutar `check`. La publicación de varios archivos no es atómica frente a una interrupción abrupta.

## Resultados y límites

Los cinco comandos terminaron con código 0 en el árbol aprobado. Vitest aprobó **89 de 89 pruebas MDD** y TypeScript aprobó los contratos positivos y negativos. También aprobaron ESLint del generador y de los tres servicios, el typecheck de la raíz, y el typecheck y la compilación independiente de Logistics, Inventory y Realtime. Los builds emitieron JavaScript y declaraciones de los cuatro módulos en un directorio temporal. [Comandos, códigos y versiones](evidencias/f04/37b47e363a2142b6eec9e88261beeec88fb6cf2a/verificaciones.log)

- Las dos secuencias de generación y una copia limpia materializada desde Git produjeron los mismos **siete SHA-256**. Vitest verificó también dos raíces físicas y entradas PIM con CRLF.
- Una copia temporal con un PSM corrupto, un TS editado, un TS ausente y dos archivos extra produjo código 1 y cinco diagnósticos. Los archivos permanecieron intactos. Otro caso detectó un PSM válido desactualizado respecto al PIM.
- M-01 trasladó PP-T02 y obtuvo `illegalEdge` al pedir PACKING → SHIPPED. M-03 cambió el resultado en la igualdad de umbral de `true` a `false`. M-05 cambió la cola principal y su DLQ en un canal instrumentado y conservó el hash del contrato del productor. En cada caso cambiaron su PSM y el módulo correspondiente. [Resultados por ruta y mutación](evidencias/f04/37b47e363a2142b6eec9e88261beeec88fb6cf2a/resultado.json)

La evidencia identifica por SHA el árbol Git con el código, las pruebas y los artefactos evaluados antes de adjuntar el expediente. La verificación se ejecutó en Windows. Las comprobaciones de portabilidad cubren formato, raíces temporales y ausencia de rutas absolutas en las salidas.

Las pruebas de F04 acreditan generación, diagnóstico, sintaxis, contratos estáticos y decisiones aisladas. Los adaptadores funcionales conservan su implementación de V0. La paridad SQL, los efectos transaccionales, la entrega real AMQP y la equivalencia de versiones se verifican en las fases previstas. RNF-09 conserva sus objetivos sujetos a aprobación y medición. RNF-10 sigue pendiente de comparar V0/V1/V2.

## Preparación para integrar

1. **F05 · Logistics.** Caracterizar primero el HTTP 409 abierto en V0 aislada. Registrar el cuerpo y el código de respuesta, la secuencia de asignación y PATCH, y las versiones y estado observados. Con la puerta resuelta, pasar a `evaluateChangeStatus` los hechos de la fila bloqueada, traducir los cinco motivos a las excepciones existentes y conservar el UPDATE condicional y sus efectos. Ejecutar T-M-01-01/02. [Guía de integración F05](ARQUITECTURA_MDD.md#f05--logistics) · [Protocolo del 409](ARQUITECTURA_MDD.md#http-409-abierto--puerta-de-entrada-a-f05)
2. **F06 · Inventory.** Conectar la resta en `toStock`, el predicado en `enqueueStockEvents` y los cuatro límites a los mismos decoradores. Comparar la evaluación con el filtro y las restricciones SQL, y verificar transacciones, concurrencia y replay. Ejecutar T-M-03-01/02. [Guía de integración F06](ARQUITECTURA_MDD.md#f06--inventory)
3. **F07 · Inventory y Realtime.** Tipar los datos publicados y usar las constantes locales en el outbox y el binding. Probar lectores con eventos actuales y heredados, interoperabilidad entre versiones, ACK/NACK, reconexión, entrega y actualización de la consola autorizada. Ejecutar T-M-05-01/02 en entorno aislado. [Guía de integración F07](ARQUITECTURA_MDD.md#f07--inventory-y-realtime)
