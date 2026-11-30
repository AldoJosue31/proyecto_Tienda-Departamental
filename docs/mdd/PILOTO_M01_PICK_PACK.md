# Piloto M-01 · Pick & Pack

F05 conecta la política generada de RF-14 a la decisión real de preparación, despacho y entrega en Logistics. La validación compara V0 con el candidato de Logistics usando los mismos oráculos locales y de integración.

## Cadena de trazabilidad

| Etapa | Artefacto y responsabilidad |
| --- | --- |
| RF-14 → PP-T01–06 | [Ficha UML](../../models/uml/estados/pick-pack.md) · [Máquina editable](../../models/uml/estados/M-01-pick-pack.puml) |
| Metamodelo y PIM | [Esquema y semántica](../../models/metamodels/M-01.ts) · [M-01 PIM](../../models/pim/M-01.json) |
| M2M → PSM → M2T | [Transformador M2M](../../models/transformations/M-01.m2m.ts) · [Tabla y opcodes PSM](../../models/psm/M-01.json) · [Emisor M2T](../../models/transformations/M-01.m2t.ts) |
| Política y adaptador | [`evaluateChangeStatus`](../../services/logistics-service/src/generated/pick-pack.generated.ts) · [`ShipmentsService.changeStatus`](../../services/logistics-service/src/shipments/shipments.service.ts) |
| Oráculos | [Caracterización Vitest](../../services/logistics-service/test/pick-pack-characterization.test.ts) · [Playwright, Gateway y PostgreSQL](../../e2e/mdd/pick-pack.spec.ts) |

El PIM y PSM representan PENDING, PACKING, SHIPPED, DELIVERED y CANCELLED, los papeles ADMIN y EMPLOYEE, y la precedencia propiedad → versión → actor de entrega → datos de despacho → arista. CANCELLED y DELIVERED son terminales. La tabla canónica permite PP-T01 PENDING → PACKING, PP-T02 PACKING → SHIPPED y PP-T03 SHIPPED → DELIVERED. PP-T04–06 documentan cancelación, asignación y ubicación como fronteras del servicio. Los cinco comandos MDD verificaron la cadena íntegra y conservaron los bytes canónicos de M-01.

## HTTP 409 y línea base

Se reprodujo el conflicto sobre V0 aislada. El navegador envió PACKING con versión 1 mientras la asignación aún no había respondido. La fila ya tenía versión 2 al decidir el empaque. El dominio confirmó `SHIPMENT_VERSION_CONFLICT`, y el BFF presentó su respuesta genérica con el mismo HTTP 409. Al esperar la confirmación y el estado actualizado del tablero, la misma secuencia pasó con las versiones esperadas. La corrección del caso histórico añade esa sincronización y mantiene HTTP 200 como expectativa. Se documentó aparte la ventana de concurrencia de la interfaz. [Diagnóstico y traza](evidencias/f05/DIAGNOSTICO_HTTP_409.md)

## Cambio funcional y reversión

`ShipmentsService.changeStatus` valida los argumentos y lee la fila con `FOR UPDATE`. A continuación entrega al módulo generado los hechos de la fila y del actor autenticado. Un catálogo exhaustivo convierte cada motivo a la excepción HTTP de V0. Se retiraron la tabla y las guardias operativas escritas a mano en ese método. La exportación pública `allowedOperationalTransition` se sirve desde el mismo módulo generado.

Los controladores siguen fijando los permisos y los contratos. El UPDATE condicional aún verifica la versión y conserva su propio 409, los hitos, la transacción, el historial y el outbox. La asignación conserva su control de propiedad. Los consumidores de Orders, la proyección, cancelación y ubicación retienen sus fronteras.

Para revertir la integración, restaurar `shipments.service.ts` desde el punto de control F04 `8e31fdc` en una nueva revisión y reconstruir Logistics. La política generada, la sincronización de la prueba y los oráculos sirven para repetir la comparación. Ejecutar Vitest de Logistics y los dos casos dirigidos de Compose antes de certificar la reversión.

## Verificación

| Control | V0 y candidato |
| --- | --- |
| Vitest de Logistics | 35/35 antes y 35/35 después. Incluye 17 pruebas nuevas con los mismos casos y oráculos. Cubre versión, propiedad, precedencia, terminales, éxito, UPDATE condicional, hitos, auditoría y llamada al outbox. |
| Playwright dirigido | 2/2 antes y 2/2 después. El recorrido real asignó, empacó y despachó desde la web y entregó con el repartidor asignado. El otro caso ejercitó errores 403, 409 y 422, cancelación y dos comandos simultáneos con una sola escritura. |
| Comparación persistida | Los dos informes normalizados coincidieron. Incluyen estados, versiones, historial, actor/rol, hitos y eventos. El caso de entrega confirmó la propagación del ID de correlación en HTTP. PostgreSQL mostró los eventos marcados publicados tras la confirmación de RabbitMQ. |
| Modelo y paquetes | 89/89 MDD. Lint de Logistics y pruebas web, typecheck y build independiente de Logistics aprobados. La verificación de deriva quedó en cero. |

Para la mutación se movió el origen de PP-T02 de PACKING a PENDING en una copia temporal y se ejecutaron M2M y M2T. Cambiaron los SHA-256 de PSM y TS. Se reconstruyeron las dos imágenes de Logistics con el mismo adaptador y se ejecutó el mismo PATCH con versión vigente, asignación y dirección. Con política canónica devolvió 200, SHIPPED versión 4 y tres eventos confirmados. Con la política mutada devolvió 409 `INVALID_SHIPMENT_TRANSITION`, mantuvo PACKING versión 3 y dos eventos confirmados. Esta diferencia se observó sobre el servicio y la base reales. [Resultados y reproducción](evidencias/f05/README.md)

La comparación abarca el piloto RF-14. Web y Logistics de la línea base se construyeron con fuentes V0. Los demás servicios respaldaron el escenario con imágenes locales fijadas por ID. Las pruebas dirigidas usan Compose aislado, PostgreSQL, RabbitMQ y Playwright. Las aserciones Vitest con dobles abarcan la decisión y la interacción del servicio con sus dependencias. Los flujos de los otros pilotos, RNF-09 y la equivalencia completa de RNF-10 corresponden a sus fases. F06 queda preparada para integrar M-03 previa autorización.
