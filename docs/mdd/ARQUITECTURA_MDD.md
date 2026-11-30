# Arquitectura MDD de los tres pilotos

**Especificación de fase 03 · 28 de noviembre de 2026 · revisión de diseño 1.** Los seis documentos JSON de §8 son ejemplos completos de entrada y salida esperada. Constituyen el oráculo inicial de fase 04. Las rutas de implementación de §10 son previstas. La evidencia funcional disponible corresponde a V0.

## 1. Resumen ejecutivo

Una herramienta de desarrollo en la raíz valida tres modelos declarativos, transforma cada uno en un descriptor de plataforma autónomo y emite cuatro módulos TypeScript locales. Logistics obtiene su política operativa, Inventory sus cálculos y su contrato de publicación, y Realtime la topología que realmente declara al conectarse. Cada servicio compila con sus propias dependencias. El primer consumidor funcional se conectará en fase 05, después de caracterizar el conflicto de empaque observado en V0.

## 2. Alcance

| Piloto | Unidad transformable | Frontera de caracterización |
| --- | --- | --- |
| RF-14 · M-01 | Decisión de transición operativa bajo la fila bloqueada | Proyección inicial, cancelación privada o por evento, asignación, ubicación, historial y outbox |
| RF-10 · M-03 | Disponible, bajo stock y límites numéricos de entrada para DTO | Filas, reservas, SQL condicional, revisión y atomicidad |
| RF-13 · M-05 | Contrato publicado de stock y suscripción del consumidor | Confirmación del outbox, deduplicación volátil, revisión, autorización del socket y actualización visual |

La fuente descriptiva es el [catálogo UML](../../models/uml/README.md). Las decisiones se apoyan en las fichas de [Logistics](../../models/uml/estados/pick-pack.md), [Inventory](../../models/uml/clases/inventario.md) y [eventos](../../models/uml/eventos/inventory-realtime.md). Los tres PIM modelan una política, una estructura y un enlace respectivamente. Órdenes, Auth, Analytics y el navegador intervienen como contratos o superficies observables.

## 3. Decisiones tecnológicas

| Herramienta local | Uso y límite |
| --- | --- |
| Node.js y npm | CLI de archivos usando `fs`, `path`, `os` y `crypto`. Ejecutar con el lock de la raíz y los binarios npm locales. Referencia reproducible de F01: Node 22.21.0 y npm 11.6.2. Registrar versiones efectivas con la evidencia. |
| JSON UTF-8 | Notación de instancias de modelo, portable y revisable. Carece por sí sola de tipos de dominio, integridad referencial y semántica. |
| Zod 4 y TypeScript | Esquemas cerrados, uniones discriminadas y tipos inferidos. Segunda pasada pura para referencias, compatibilidad y semántica entre nodos. Usar el `tsx` ya declarado para el CLI. TypeScript por sí solo pierde los tipos al leer JSON. |
| Vitest y compilador TypeScript | Casos focalizados por ruta, pruebas negativas y de equivalencia. `tsc --noEmit` comprueba contratos y tipos de salida. Playwright y certificación existentes quedan para integración. |
| NestJS | Los adaptadores existentes controlan autorización, excepciones y efectos. Los módulos generados exportan datos literales y funciones puras. El binario desplegado carece de dependencia del CLI. |

Las dependencias se resuelven desde el [manifiesto raíz](../../package.json) y su lock. EMF/Ecore, ATL y Acceleo aportarían herramientas de edición, navegación de grafos y transformación para ecosistemas heterogéneos, con un segundo entorno de compilación. Tres familias finitas y un destino de código permiten expresar las mismas decisiones locales mediante esquemas y funciones comprobables. Un motor de plantillas añadiría otro lenguaje a cuatro emisores pequeños. Se acepta mantener a mano el diagnóstico semántico, las reglas de migración y las pruebas de mapeo. JSON Schema sería transportable entre lenguajes, pero igualmente necesitaría una segunda pasada para las relaciones del dominio.

## 4. Arquitectura general MDD

1. La matriz relaciona RF y RN con una ficha UML y sus IDs estables. Una persona revisa la traducción de la ficha al PIM.
2. El CLI carga el PIM, valida su esquema y comprueba restricciones semánticas. M2M recibe el valor validado y un perfil fijo de plataforma v1 expresado en su módulo de transformación.
3. M2M devuelve un objeto PSM serializable. Se valida contra un esquema de salida distinto, se verifica la cobertura de IDs y se escribe como JSON versionado. Puede abrirse, validarse o entregarse a M2T por sí solo.
4. M2T acepta **solo el PSM validado** y sus reglas de emisión versionadas. Produce bytes por ruta relativa predefinida. El CLI controla la E/S. Ningún transformador consulta Git, red, entorno, reloj o bases de datos.
5. Los servicios importan las salidas locales en las fases 05–07. La prueba por ID y su evidencia por SHA cierran la cadena en la matriz existente.

**Metamodelo**: clases de elementos admitidos, tipos, relaciones y reglas, por ejemplo, el esquema de transición y la prohibición de salir de un terminal. **Modelo**: la máquina M-01 que contiene PP-T02. **Instancia de dominio**: un envío sintético en PACKING con versión 3 y repartidor asignado. El PIM es a su vez una instancia del metamodelo. **Artefacto generado**: la política TypeScript que evalúa ese envío. El PSM ocupa ambos papeles de modelo de plataforma y de salida de M2M.

## 5. Diseño de metamodelos

### Convenciones normativas

En §8, cada objeto fija los nombres de propiedad y su anidamiento exactos. Todos son obligatorios y cerrados (`z.strictObject`), incluidos los registros de claves fijas. Listas y tuplas conservan el tipo y aridad descritos aquí. Los textos son cadenas no vacías, sin conversión implícita, y las cantidades de configuración son enteros seguros. Rechazar propiedades desconocidas, elementos repetidos en conjuntos, nulos fuera de los puntos explícitos, tipos incorrectos y documentos malformados. Valores semánticos, nombres de símbolos, columnas y rutas provienen de los vocabularios cerrados de esta especificación. Prohibir expresiones TS, fragmentos SQL y nombres de archivo suministrados por el modelo.

Cabecera común mínima en los dos niveles: `schema` (literal `pim/1` o `psm/1`), `id` y `rf`. Unión de tres variantes discriminada por `id`, con relación 1:1 fija M-01/RF-14, M-03/RF-10, M-05/RF-13. La ruta determina el nivel esperado. La versión del contrato del evento es independiente de la del esquema. Un cambio incompatible de estructura, significado u orden de evaluación exige una versión nueva del esquema y del mapeo, fixtures de migración y regeneración revisada. Una nueva revisión del contenido compatible se identifica por Git. Rechazar versiones desconocidas explícitamente, sin aplicar valores por defecto. Conservar PP-T*, INV-* y EVT-* a través de los dos niveles. Comparar como conjuntos las referencias de procedencia de la salida con los IDs de entrada, permitiendo relaciones uno a muchos. Usar nombres locales estables para guardias, campos y símbolos dentro de cada piloto.

| Familia | Entidades, relaciones y cardinalidad | Validación semántica |
| --- | --- | --- |
| M-01 máquina | Cinco estados distintos, dos terminales, dos ramas de proyección inicial, dos roles operativos. `checks` es una secuencia ordenada de cinco identificadores de guardia. `operations` contiene tres tuplas [id, origen, destino, hito]. `boundaries` contiene tres tuplas [id, conjunto de orígenes, resultado]. | Todos los extremos existen, cada par operativo es único y distinto, ningún origen es terminal, los terminales carecen de aristas operativas. Ambas ramas iniciales y los resultados de cancelación concuerdan con §6. Una guardia por clase y orden de precedencia inalterable. Hito asociado al destino (PACKING/packed, SHIPPED/shipped, DELIVERED/delivered). PP-T04 nunca entra en la tabla operativa. |
| M-03 restricciones | Un par de claves de stock, una regla por INV-01…07. `stockKey` es un par ordenado. `balance` relaciona físico/reservado. `available` es una tupla operador y dos operandos; `low`, una tupla política de nulo, comparador, operandos. `quantity`, `thresholdInput` y `revision` son pares [mínimo,máximo]. `reservationStates` enumera cuatro estados. | Referencias a campos del registro correctas, operandos numéricos y compatibles con nulabilidad. Rangos ordenados, revisión segura y positiva, mínimo de cantidad positivo, umbral de entrada no negativo. Comparador `le` o `lt` para modelar inclusividad; la línea aprobada de V0 usa `le`. Un INV puede sustentar varios símbolos o controles externos. |
| M-05 enlace | Dos componentes distintos, una relación de publicación y una de suscripción al mismo contrato, un evento lógico con nombre y versión positiva, un nombre lógico de suscripción y una proyección. Siete IDs, un diccionario de campos de datos emitidos, un perfil de lectura y una política de entrega. | Resolver productor y consumidor, ausencia de ciclos en este enlace, un solo propietario del contrato. La lectura admite todos los mensajes publicados, incluidos sus campos requeridos. La proyección elimina branchName. Clave de orden por sucursal y variante, deduplicación por evento. Las políticas de rechazo y de reintento pertenecen a extremos distintos. |

Los esquemas PSM tienen las mismas normas de cierre y cabecera. §7 define sus restricciones de plataforma y §8 su forma completa. Para implementar Zod, usar literales para las etiquetas de vocabulario y tuplas para las filas posicionales. Cada clave de un objeto de §8 es obligatoria. La DLQ incluye la clave dlx con valor null. Las listas de conjuntos aceptan cualquier permutación sin repetidos. Las tuplas, listas de prioridad y pares de límites son posicionales. La nulabilidad u opcionalidad descrita por un código de campo pertenece al mensaje o dato de negocio que representa. Los nombres de las propiedades del ejemplo fijan el esquema, no los valores mutables del modelo. Se distinguen estos últimos en §§6–8. En M-01, cada PP-T01–03 aparece una vez en operations/next y una vez en effects; cada PP-T04–06 una vez en boundaries/external. Los tres destinos e hitos y el significado de los checks están fijados, el origen operativo es una referencia editable bajo las restricciones de la tabla. En M-03, mínimos y máximos son datos numéricos del modelo, con los mínimos de dominio ya descritos y el tope de revisión del lenguaje y la base. La política de nulo, la resta y sus operandos son fijos en v1. En M-05 la versión y el nombre lógico de suscripción son datos; el conjunto de campos y los perfiles de entrega/lectura se fijan por vocabulario. Al validar un PSM recalcular los vínculos internos (destino/hito, tipo de opcode, sufijos de versión y DLQ, referencias de exchanges, colas y claves) sin releer el PIM. Las colecciones y el vocabulario técnico restantes son los de §8. Un PSM consistente pero distinto del PIM versionado se detecta en check. El validador estructural y semántico admite las mutaciones descritas en §13, mientras que el oráculo de compatibilidad de V0 detecta su efecto. Para errores múltiples, ordenar por piloto, puntero JSON y código; conservar el orden operativo dentro del modelo.

## 6. Diseño de modelos PIM

### M-01 · Decisión sobre un envío

`initial` asigna el resultado de proyectar una compra ONLINE nueva según exista una marca previa de cancelación. Se conserva el canal nulo en lecturas heredadas. ADMIN y EMPLOYEE son los roles admitidos para operaciones. A-08 y A-09 describen tareas de preparación y reparto. CUSTOMER puede leer envíos propios con datos limitados. La cancelación privada de Orders y la consumida por evento tienen identidad de sistema. Los métodos públicos siguen validando la entrada y resolviendo el envío antes de decidir.

Para una solicitud operativa, las guardias se evalúan **incluso si la arista pedida es ilegal**, en este orden. `ownership` rechaza al empleado que intenta operar un envío con repartidor ajeno. `version` exige igualdad. `deliveryActor` exige para DELIVERED que el empleado sea el repartidor asignado (incluso si falta asignación); ADMIN puede entregar un envío heredado. `dispatchData` exige para SHIPPED que existan repartidor y dirección (misma comprobación de presencia de V0). `edge` exige un par de la tabla. El éxito incrementa versión, fija el hito del destino y registra historial OPERATIONS y evento de cambio en una transacción.

PP-T04 convierte PENDING/PACKING en CANCELLED con historial, evento e incremento de versión. La operación privada sobre un envío ausente conserva la marca y devuelve NOT_PROJECTED; la repetida en CANCELLED es idempotente y postdespacho devuelve conflicto. El evento tardío almacena marca y conserva SHIPPED/DELIVERED. PP-T05 conserva estado, verifica empleado habilitado, autoasignación/propiedad y versión, valida dirección de 1–500 caracteres y registra auditoría con versión incrementada sin evento de estado. PP-T06 solo aplica a SHIPPED y repartidor coincidente, valida coordenadas, fuente y fecha; una señal más nueva persiste y publica seguimiento con versión de envío intacta. La ficha es el oráculo de estos tres límites. Los códigos `cancel`, `assign` y `locate` del PIM denotan esos contratos, incluidos actores y resultados.

### M-03 · Saldo, entrada y reserva

Una existencia tiene un variantId y un branchId, físico y reservado enteros no negativos, punto de reorden entero opcional/nulo y revisión positiva. Cada reserva referencia una existencia y una orden, tiene cantidad positiva, caducidad y uno de los cuatro estados de §8. Una existencia admite cero o más reservas y movimientos. `boundedReserved` significa `0 ≤ reserved ≤ onHand`. Disponible cero equivale a agotado. El evento de bajo stock se genera **en cada cambio** que satisface el predicado, también al permanecer por debajo del umbral. El límite de un millón aplica a los campos de entrada indicados, no al total físico acumulado.

| Operación | Precondición y resultado relevantes para las pruebas |
| --- | --- |
| Reservar | Disponible ≥ q, q positiva. Reservado aumenta q, se crea RESERVED y se encola stock. |
| Confirmar / liberar | Reserva vigente y bloqueada. Confirmar consume q física y reservada. Liberar resta q reservada. Estados COMMITTED y RELEASED. |
| Vencer | RESERVED con caducidad ≤ ahora. Libera q y queda EXPIRED. La transición puede confirmar la expiración antes de devolver conflicto. |
| Movimiento | RECEIPT/ADJUSTMENT_IN suman q; ADJUSTMENT_OUT/PHYSICAL_SALE restan q. El físico resultante cubre la reserva. El umbral omitido o nulo conserva el actual en la actualización. |
| Reponer | Cancelación deduplicada por evento y líneas. Reposición, auditoría y outbox son atómicos. |

INV-05 denota revisión inicial 1 e incremento por actualización. INV-06 conserva unicidad local (actor, clave) para reservas y, separadamente, para operaciones, además del par (reserva, operación). Un replay devuelve la reserva registrada aunque cambie el payload. INV-07 denota atomicidad local y deduplicación de la reposición. Son restricciones de persistencia caracterizadas. El PIM selecciona sus semánticas mediante vocabulario cerrado; la ejecución de estos contratos pertenece a Inventory.

### M-05 · Publicación y recepción de stock

`inventory.stock.changed` y versión 1 identifican el contrato lógico. Inventory registra el cambio y la intención de publicación atómicamente. Puede haber reentrega. Realtime procesa mensajes válidos nuevos para una audiencia operativa, reconoce obsoletos/duplicados y aparta mensajes inválidos. La entrega al navegador depende de la conexión y la resincronización. Los IDs EVT-B* denominan relaciones lógicas de entrega y rechazo conservando trazas UML; el PIM carece de parámetros de broker.

El sobre lógico lleva eventId, eventType, occurredAt, correlationId, producer y data. La semántica de `stockEnvelope` se precisa en §7. El emisor garantiza branchName y revision; el lector tolera un evento heredado sin revisión e ignora branchName. `newerStock` selecciona la primera actualización por par, luego revisión estrictamente mayor cuando hay revisión conocida. Una revisión desplaza un mensaje previo sin ella. Entre dos mensajes sin revisión prevalece lastUpdatedAt estrictamente posterior. La deduplicación tiene memoria limitada. Tras reconectar, el dashboard puede recargar el snapshot.

## 7. Diseño de modelos PSM

**Logistics.** `next` es un registro total sobre `ShipmentStatus`; cada fila contiene de cero a tres pares [destino, id de arista]. `guards` es una lista ordenada de pares [opcode, motivo de rechazo]. Cada opcode tiene una única firma sobre los hechos `from, to, actorRole, actorId, courierId, deliveryAddress, expectedVersion, actualVersion`. Los motivos son literales internos y distinguen los dos 403 con mensajes distintos. `roles` son los dos literales válidos de `ShipmentActor["role"]`. `effects` asocia cada ID operativo a una columna de hito existente como referencia de integración. `external` registra los otros tres IDs y el adaptador que ejecuta su semántica. `initialStatus` conserva la proyección normal y cancelada. Comprobar extremos, terminales vacíos, IDs y guardias incluso al cargar un PSM por separado. Solo los pares operativos y las decisiones de guardia se emiten como lógica ejecutable.

**Inventory.** `columns` liga las claves y atributos a columnas locales, `checks` describe no negatividad, relación y nulabilidad. `functions` es un registro cerrado de dos instrucciones tipadas [id, opcode, parámetros en orden]. `subNumber` devuelve número; `nullableLte` y `nullableLt` devuelven booleano y evalúan primero el nulo. `dtoBounds` contiene dos pares aptos para los decoradores de movimiento/reserva. `storage` asocia invariantes a las garantías SQL/servicio descritas en §§6 y 8. Verificar tipos, aridad, nombres, límites y compatibilidad de los símbolos con `InventoryStock`. PostgreSQL usa enteros para existencias y BIGINT acotado para revisión, que llega a TS como número seguro. La revisión se convierte en el adaptador existente. SQL conserva la autoridad en concurrencia. El PSM no emite SQL.

**Inventory y Realtime.** Un PSM produce dos módulos privados. `wireType`, `publish.key` y las dos claves de `bindings` deben coincidir. `version` debe coincidir con el sufijo `.vN`. Dos exchanges topic durables, dos colas durables y dos bindings exactos. `queues[0].dlx` resuelve al exchange de rechazo. La DLQ carece de DLX. `noAck=false`, `nackRequeue=false`. Las colas deben ser distintas y ningún nombre acepta comodines. Validar nombres AMQP como cadenas cortas de hasta 255 bytes UTF-8 después de derivar el nombre más largo (incluida la DLQ). La proyección usa `stock.updated` con `StockUpdatedEvent`. El perfil del productor incluye confirmaciones y backoff `min(60, 2^min(intentos,6))` segundos. La reconexión del consumidor tras 1.000 ms y la capacidad 5.000 por caché son políticas distintas. El flujo de stock tiene cero colas de reintento por TTL.

El perfil `stockEnvelope` se materializa como `envelope` en la salida. Los códigos de campo `uuid, iso, text, nullableText, natural, nullableNatural, positive, dateText` significan UUID (el lector actual admite versiones 1–5), fecha ISO emitida, cadena, cadena o null, entero seguro ≥0, ese entero o null, entero seguro ≥1 y cadena parseable como fecha. `eventLiteral` y `producerLiteral` remiten a `wireType` y `producer`; `payload` remite a `data`. La lectura exige occurredAt de tipo string, permite extras e ignora branchName, exige reorderPoint incluso siendo anulable, y permite **ausencia** de revision, nunca null. Comprueba available = onHand − reserved. Los esquemas cerrados del metamodelo validan descriptores. Endurecer el parser de mensajes heredados rompería el contrato vigente.

## 8. Reglas de transformación M2M

Usar `toPsm(pim)` por familia, sin E/S. El despachador valida cabecera y esquema PIM, luego semántica, aplica el perfil y valida esquema y semántica PSM y cobertura de IDs antes de publicar. Un fallo se trata según §11. Los ejemplos siguientes muestran valores JSON completos. Se permite el orden de presentación de claves que facilite su lectura. Para escritura rige §9.

### M-01 · Máquina → tabla y decisiones ordenadas

Entrada de referencia, esquema `pim/1 × M-01`:

```json
{
  "schema":"pim/1","id":"M-01","rf":"RF-14",
  "states":["PENDING","PACKING","SHIPPED","DELIVERED","CANCELLED"],
  "terminal":["CANCELLED","DELIVERED"],
  "initial":{"normal":"PENDING","priorCancellation":"CANCELLED"},
  "roles":["ADMIN","EMPLOYEE"],
  "checks":["ownership","version","deliveryActor","dispatchData","edge"],
  "operations":[["PP-T01","PENDING","PACKING","packed"],["PP-T02","PACKING","SHIPPED","shipped"],["PP-T03","SHIPPED","DELIVERED","delivered"]],
  "boundaries":[["PP-T04",["PENDING","PACKING"],"cancel"],["PP-T05",["PENDING","PACKING","SHIPPED"],"assign"],["PP-T06",["SHIPPED"],"locate"]]
}
```

Inicializar una fila vacía por estado; por arista, agregar [destino,id] al origen y resolver el hito según el diccionario packed/shipped/delivered → packed_at/shipped_at/delivered_at. Aplicar a `checks` el diccionario de pares de la salida en el mismo orden. Para fronteras usar los adaptadores indicados y preservar los orígenes como conjunto. Resolver `normal/priorCancellation` en ese orden. Salida de referencia, esquema `psm/1 × M-01`:

```json
{
  "schema":"psm/1","id":"M-01","rf":"RF-14",
  "statusType":"ShipmentStatus","roles":["ADMIN","EMPLOYEE"],
  "initialStatus":["PENDING","CANCELLED"],
  "next":{"PENDING":[["PACKING","PP-T01"]],"PACKING":[["SHIPPED","PP-T02"]],"SHIPPED":[["DELIVERED","PP-T03"]],"DELIVERED":[],"CANCELLED":[]},
  "guards":[["employeeOtherCourier","otherCourier"],["differentVersion","staleVersion"],["employeeCannotDeliver","deliveryDenied"],["missingDispatchData","trackingRequired"],["missingPair","illegalEdge"]],
  "effects":{"PP-T01":"packed_at","PP-T02":"shipped_at","PP-T03":"delivered_at"},
  "external":{"PP-T04":["cancel",["PACKING","PENDING"]],"PP-T05":["assignTracking",["PACKING","PENDING","SHIPPED"]],"PP-T06":["recordCourierLocation",["SHIPPED"]]}
}
```

Ejemplos inválidos: PP-T02 con origen DELIVERED, dos aristas con el mismo par, `version` antes de `ownership` o `next` sin CANCELLED. Rechazar en el puntero del elemento; no completar tablas defectuosas al leer el PSM. La regla de alcance acepta cambiar el origen de una arista por otro no terminal distinto del destino, siempre que se conserve la unicidad. El oráculo de V0 fija los tres pares aprobados.

### M-03 · Restricciones → funciones, tipos y límites

Entrada de referencia, esquema `pim/1 × M-03`:

```json
{
  "schema":"pim/1","id":"M-03","rf":"RF-10",
  "stockKey":["variantId","branchId"],"balance":"boundedReserved",
  "available":["subtract","onHand","reserved"],
  "low":["falseWhenNull","le","available","reorderPoint"],
  "quantity":[1,1000000],"thresholdInput":[0,1000000],"revision":[1,9007199254740991],
  "reservationStates":["RESERVED","COMMITTED","RELEASED","EXPIRED"],
  "rules":{"INV-01":"uniqueStock","INV-02":"boundedAmounts","INV-03":"netAvailable","INV-04":"reorderEachChange","INV-05":"monotoneRevision","INV-06":"reservationReplay","INV-07":"atomicStockEvents"}
}
```

Traducir claves y campos a los nombres de `inventory_stock`. `boundedReserved` selecciona tres comprobaciones de saldo, `boundedAmounts` también selecciona la comprobación nullable del umbral. Bajar `subtract` a resta de dos números; combinar `falseWhenNull` con `le/lt` para elegir `nullableLte/nullableLt`. Copiar límites a constantes aptas para decoradores. Mapear INV-05/06/07 a los controles externos y conservar todos los IDs en los destinos indicados. Estados de reserva son un conjunto en orden canónico. Salida de referencia, esquema `psm/1 × M-03`:

```json
{
  "schema":"psm/1","id":"M-03","rf":"RF-10",
  "stockType":"InventoryStock",
  "columns":{"variantId":"variant_id","branchId":"branch_id","onHand":"on_hand","reserved":"reserved","reorderPoint":"reorder_point","revision":"revision"},
  "checks":{"INV-01":["variant_id","branch_id"],"INV-02":["nonnegativeOnHand","nonnegativeReserved","reservedAtMostOnHand","nonnegativeOrNullPoint"]},
  "functions":{"availableStock":["INV-03","subNumber",["onHand","reserved"]],"isLowStock":["INV-04","nullableLte",["available","reorderPoint"]]},
  "dtoBounds":{"quantity":[1,1000000],"reorderPoint":[0,1000000]},
  "storage":{"INV-05":["beforeUpdateIncrement",1,9007199254740991],"INV-06":["reservationUniqueKeys",["COMMITTED","EXPIRED","RELEASED","RESERVED"]],"INV-07":"transactionalOutboxAndCancellationDedup"}
}
```

Ejemplos inválidos: `low` con campo inexistente, límites [2,1] o `dtoBounds.quantity` con mínimo cero. Una existencia (7,2,5) tiene disponible 5 y está bajo umbral. (2,3,5) quebranta el dominio SQL. El validador del **modelo** comprueba la definición de esas reglas; las instancias de negocio se verifican en sus fronteras actuales.

### M-05 · Enlace → perfil AMQP y contrato de publicación

Entrada de referencia, esquema `pim/1 × M-05`:

```json
{
  "schema":"pim/1","id":"M-05","rf":"RF-13",
  "components":["Inventory","Realtime"],
  "event":{"name":"inventory.stock.changed","version":1,"envelope":"stockEnvelope","data":{"variantId":"uuid","branchId":"uuid","branchName":"text","onHand":"natural","reserved":"natural","available":"natural","reorderPoint":"nullableNatural","lastUpdatedAt":"iso","revision":"positive"}},
  "publication":["EVT-P01","Inventory","atomicConfirmedRetry"],
  "delivery":["EVT-B01","persistent"],"subscription":["EVT-B02","Realtime","inventory-stock"],
  "rejection":["EVT-B03","isolateInvalid"],
  "processing":["EVT-C01","newerStock","acceptMissingRevision"],
  "projection":["EVT-C02","stock.updated","activeOperators"],
  "view":["EVT-C03","snapshotMerge"]
}
```

`wireType = name + ".v" + version`. Para Inventory usar productor `inventory-service`. Para Realtime usar `realtime.` + nombre de suscripción + `.vN` y derivar DLQ mediante `.dlq`. Nombre de suscripción permitido `^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`; nombre de evento lógico fijo en este piloto. Aplicar los nombres de exchanges del perfil y vincular ambas colas por la clave del productor. Expandir los marcadores de política a los valores de §7 y del ejemplo. Conservar el diccionario de datos tipados al expandir el sobre; `acceptMissingRevision` afecta exclusivamente la lectura. Salida de referencia, esquema `psm/1 × M-05`:

```json
{
  "schema":"psm/1","id":"M-05","rf":"RF-13","version":1,
  "wireType":"inventory.stock.changed.v1","producer":"inventory-service",
  "envelope":{"eventId":"uuid","eventType":"eventLiteral","occurredAt":"iso","correlationId":"nullableText","producer":"producerLiteral","data":"payload"},
  "data":{"variantId":"uuid","branchId":"uuid","branchName":"text","onHand":"natural","reserved":"natural","available":"natural","reorderPoint":"nullableNatural","lastUpdatedAt":"iso","revision":"positive"},
  "publish":{"id":"EVT-P01","key":"inventory.stock.changed.v1","deliveryMode":2,"confirm":true,"retryCapSeconds":60},
  "exchanges":[["departamental.events","topic",true],["departamental.events.dlx","topic",true]],
  "queues":[{"name":"realtime.inventory-stock.v1","durable":true,"dlx":"departamental.events.dlx"},{"name":"realtime.inventory-stock.v1.dlq","durable":true,"dlx":null}],
  "bindings":[["EVT-B01","EVT-B02","realtime.inventory-stock.v1","departamental.events","inventory.stock.changed.v1"],["EVT-B01","EVT-B03","realtime.inventory-stock.v1.dlq","departamental.events.dlx","inventory.stock.changed.v1"]],
  "consume":{"id":"EVT-C01","noAck":false,"nackRequeue":false,"retryQueues":0,"reconnectMs":1000,"cacheEntries":5000,"optional":["revision"],"ignore":["branchName"],"occurredAt":"text","lastUpdatedAt":"dateText","order":"newerStock"},
  "socket":{"id":"EVT-C02","event":"stock.updated","audience":["ADMIN","EMPLOYEE"]},
  "dashboard":["EVT-C03","snapshotMerge"]
}
```

Ejemplos inválidos: productor no declarado, revisión de evento fraccionaria, optional que incluye available, cola sin DLX, comodín en binding o clave de DLQ diferente de `wireType`. Una instancia heredada sin revision sigue siendo válida para lectura. Publicarla como carga nueva viola el contrato del emisor.

## 9. Reglas de transformación M2T

Cada emisor devuelve un mapa de rutas permitidas a texto. Emplear funciones TS pequeñas con líneas literales, interpolación de valores ya tipados, `JSON.stringify` para literales de texto y una rama exhaustiva por opcode. Un opcode desconocido es error de esquema. Nunca evaluar texto del PIM/PSM. Contrato público de las salidas:

| Archivo bajo `services/` | Exportaciones y responsabilidad |
| --- | --- |
| `logistics-service/src/generated/pick-pack.generated.ts` | Importaciones solo de tipo de `../shipments/shipments.types`. `allowedOperationalTransition(from: ShipmentStatus, to: ShipmentStatus): boolean` consulta la tabla total. `evaluateChangeStatus(facts: ChangeStatusFacts): PolicyFailure \| null` devuelve el primer motivo. `ChangeStatusFacts` tipa los ocho hechos de §7 con `ShipmentStatus`, `ShipmentActor["role"]`, identificadores string, asignación/dirección string o null y versiones number. `PolicyFailure` es la unión de los cinco motivos distintos. |
| `inventory-service/src/generated/stock-rules.generated.ts` | `availableStock(onHand: number, reserved: number): number`, `isLowStock(available: number, reorderPoint: number \| null): boolean` y constantes literales `QUANTITY_MIN/MAX`, `REORDER_POINT_MIN/MAX` (cuatro exports, sufijos MIN y MAX por separado). |
| `inventory-service/src/generated/stock-event.generated.ts` | `STOCK_CHANGED_TYPE` y `INVENTORY_PRODUCER` como literales, `StockChangedData` como alias estructural de datos publicados. UUID/fechas/texto → string, enteros → number, nullableNatural → number o null. El constructor del payload en Inventory conservará los campos exigidos y la revisión obligatoria. |
| `realtime-service/src/generated/stock-binding.generated.ts` | `STOCK_BINDING` como objeto `as const` con `exchange, dlx, exchangeType, queue, dlq, routingKey, durable, noAck, nackRequeue, reconnectMs, cacheEntries, producer, socketEvent`. Resolver esos valores desde exchanges/queues/bindings, consume, producer y socket del PSM. Ambos exchanges y ambas colas deben compartir durabilidad y ambos exchanges tipo para usar este descriptor compacto. |

Para `evaluateChangeStatus` producir en orden cinco comprobaciones. `employeeOtherCourier` = EMPLOYEE y repartidor presente/distinto del actor. `differentVersion` = desigualdad estricta. `employeeCannotDeliver` = destino DELIVERED y empleado distinto del asignado. `missingDispatchData` = destino SHIPPED y repartidor o dirección falsy. `missingPair` niega la búsqueda de la arista. Un rechazo devuelve el motivo del PSM, el éxito devuelve null. No consultar la tabla antes de las guardias anteriores. En Inventory `subNumber` emite `return onHand - reserved` y `nullableLte` emite `return reorderPoint !== null && available <= reorderPoint`; `nullableLt` sustituye el operador por `<`. Los decoradores de DTO aplican los límites publicados. En M-05 el PSM distinguible por perfil versiona el sobre completo; M2T emite solo los símbolos que los adaptadores necesitan, con la política externa ejercitada en pruebas.

**Bytes canónicos.** UTF-8 sin BOM, LF, dos espacios para cada nivel, una LF final, comillas dobles y punto y coma en TS. Primera línea TS `// @generated MDD v1 | <id> | models/psm/<id>.json | npm run mdd:generate`. Segunda línea `// Editar el PIM o la transformación y regenerar.`. Indicar IDs de origen con comentarios estables junto a la tabla/funciones/binding y en el bloque que describe los límites preservados externamente. No incluir fecha, UUID de generación, SHA del commit, hostname o path absoluto.

Serializar JSON con claves de objetos ordenadas recursivamente por unidades de código (nombres ASCII), sangría 2. Conjuntos en orden ascendente por valor o ID estable (aristas por ID, destinos por estado e ID). Conservar las tuplas posicionales, prioridades de guardias, orden normal/cancelado, orden principal/DLQ y operandos aritméticos. Para M2T, orden fijo de imports, tipos, constantes, funciones según dependencias; miembros de registros por clave canónica. El propio emisor determina el formato, sin formateador ambiental. F04 fijará en `.gitattributes` `text eol=lf` exclusivamente para `models/psm/*.json` y las cuatro salidas TS concretas. Así `core.autocrlf` tampoco altera el checkout en Windows. Para entradas editables aceptar LF o CRLF como espacio JSON.

**Propiedad y deriva.** Los siete archivos generados tienen rutas fijas y se revisan en el mismo cambio que sus entradas. Comparar bytes en memoria, incluida la LF final. `check` informa por ruta `missing`, `changed` o `extra` (restos `*.generated.ts` en los tres directorios reservados o `*.json` en `models/psm/`). Nunca modificar durante la comprobación. Los comandos de escritura operan solo en la lista cerrada. Ante un TS preexistente sin marcador de propiedad, fallar y mostrar ruta antes de escribir. Resolver archivos ajenos o sobrantes explícitamente con Git. Un cambio manual a una salida marcada se detecta con `check` y se reemplaza al regenerar.

## 10. Estructura de archivos

Rutas previstas desde la raíz Git `web/`. En las filas con `{…}` se crea un archivo por cada nombre enumerado.

| Rutas | Autoridad y control de versiones |
| --- | --- |
| `models/uml/` | Fuentes y SVG de F02, versionados; referencia de trazabilidad. |
| `models/metamodels/common.ts`, `models/metamodels/{M-01,M-03,M-05}.ts` | Esquemas editables Zod, tipos inferidos y validadores semánticos. Cada módulo de piloto exporta `pimSchema`, `psmSchema` y las comprobaciones de §5–8. |
| `models/pim/{M-01,M-03,M-05}.json` | Tres fuentes editables en Git, una por piloto. |
| `models/transformations/{M-01,M-03,M-05}.m2m.ts` y `models/transformations/{M-01,M-03,M-05}.m2t.ts` | Seis transformadores puros versionados. El perfil TS/NestJS/RabbitMQ v1 pertenece al M2M de su piloto. M2T exporta `emit(psm)`. |
| `models/psm/{M-01,M-03,M-05}.json` y cuatro rutas de §9 | Salidas regenerables y versionadas. Cada microservicio recibe su módulo al compilar desde su propio contexto. |
| `scripts/mdd/cli.ts`, `scripts/mdd/pipeline.ts` | CLI npm y orquestación/E/S, catálogo cerrado de pilotos/salidas y serialización canónica. |
| `package.json`, `.gitattributes` | Scripts npm y reglas LF a introducir en F04. Mantener los lockfiles vigentes. |
| `tests/mdd/{M-01,M-03,M-05,pipeline}.test.ts` | Vitest raíz. Los JSON de §8 sirven de valores esperados independientes para tests de mapeo; snapshots de texto o aserciones por función pueden vivir en el propio test. |
| `tests/mdd/tsconfig.json`, `tests/mdd/contracts.ts` | Configuración TS dedicada y comprobaciones estáticas de compatibilidad de tipos; incluir el CLI, modelos, cuatro salidas y contratos locales consumidos, con `strict`, `noEmit` e `incremental:false`. |
| `docs/mdd/evidencias/f04/<sha>/resultado.json` | Evidencia futura sanitizada por revisión. Misma convención `f05`, `f06`, `f07`, `f08`, `f12`. Versionar el resultado revisado; archivos temporales, directorios de mutación, locks, backups efímeros y dependencias quedan fuera de Git. |

La matriz existente es el índice humano. Las rutas en §10 y los comentarios de origen bastan para recorrer el mapeo sin una segunda base de trazabilidad.

## 11. Especificación de comandos

Ejecutar desde la raíz con dependencias del lock raíz. Los primeros cuatro scripts invocan `tsx scripts/mdd/cli.ts <validate|transform|generate|check>`. `test` invoca `vitest run tests/mdd && tsc -p tests/mdd/tsconfig.json`. Las pruebas con tipos de cada servicio usan sus dependencias locales instaladas desde sus propios locks cuando el compilador las requiera. Preflight de herramientas en fase 04, sin instalar paquetes nuevos.

| npm run | Entrada y orden | Resultado esperado |
| --- | --- | --- |
| `mdd:validate` | Validar los tres PIM y, si existe `models/psm/*.json`, validar individualmente cada PSM conocido. Rechazar ID/ruta incorrecta o archivo extra. | Resumen sintáctico/semántico por nivel e ID, sin escritura. Permite arrancar desde PIM sin salidas. `check` exige luego completitud. |
| `mdd:transform` | Leer únicamente las tres fuentes PIM y los perfiles; validar, mapear, validar los tres PSM y sus trazas. | Publicar las tres salidas JSON de §10. Evita reescribir archivos idénticos. |
| `mdd:generate` | Cargar los tres PSM versionados completos, validar independientemente de PIM, emitir TS y validar inventario. | Publicar los cuatro TS de §9. No invoca M2M. Puede reproducirse con una copia aislada de PSM más el emisor. |
| `mdd:check` | Desde los PIM ejecutar las dos etapas dos veces en contextos limpios en memoria. Comparar mapas ruta→bytes entre sí, después con inventario y bytes de disco. | Salida de lectura con diferencias por ruta y SHA-256 esperado/observado cuando existan. Detecta PSM obsoleto incluso si sigue siendo válido y TS editado aunque compile. |
| `mdd:test` | Vitest dirigido con ejemplos, mutaciones y CLI en temporales; después compilación estática dedicada. Para ejecución desde checkout se esperan las siete salidas versionadas. | Código de éxito únicamente con ambas etapas satisfactorias; evidencia de ejecución aparte de los artefactos generados. |

Secuencia de edición: validate → transform → generate → check → test. Para CI sobre un checkout: validate → **check antes de cualquier escritura** → test. En CLI: 0 éxito; 1 deriva, no determinismo o prueba fallida; 2 entrada ausente obligatoria, JSON/esquema/referencia inválida, argumento desconocido o mapeo sin soporte; 3 fallo de E/S, bloqueo concurrente o conflicto de propiedad. En `check` una salida ausente o corrupta es deriva (1), aun si no se puede parsear; un PIM ilegible por sintaxis es entrada inválida (2). Para `mdd:test` npm propaga el código real de Vitest o tsc (cualquier valor distinto de cero falla). Diagnóstico CLI en stderr: etapa, piloto, ruta relativa, puntero JSON, código estable y explicación. En stdout el inventario ordenado. Nunca volcar payloads reales.

Preparar y validar el lote completo antes de tocar destinos. Para escrituras serializar por raíz física con lock exclusivo compartido entre transform/generate/check (para `check` usar directorio temporal del sistema y clave derivada de la ruta real, sin escribir en el árbol). Escribir en temporales hermanos y renombrar; ante fallo restaurar los destinos ya reemplazados desde copias de esa invocación. Liberar en finally. Tras interrupción abrupta, verificar que el proceso dueño terminó, recuperar el lote desde Git o regenerar ambas etapas y exigir `check`. Siete archivos no constituyen una transacción del sistema de archivos. La comprobación completa impide certificar un lote parcial.

## 12. Puntos de integración y reversión

### F05 · Logistics

En `ShipmentsService.changeStatus` validar UUID, estado y versión con los métodos actuales, tomar la fila con `FOR UPDATE` y conservar el 404. A continuación invocar `evaluateChangeStatus` con campos de la fila bloqueada y del actor ya autenticado. El adaptador convierte el resultado a las **mismas** excepciones que V0:

| Motivo | HTTP, código y mensaje literal |
| --- | --- |
| otherCourier | 403 · SHIPMENT_NOT_ASSIGNED · Este envío pertenece a otro repartidor. |
| staleVersion | 409 · SHIPMENT_VERSION_CONFLICT · El envío fue actualizado por otra sesión. Actualiza el tablero e inténtalo de nuevo. |
| deliveryDenied | 403 · SHIPMENT_NOT_ASSIGNED · Solo el repartidor asignado puede confirmar esta entrega. |
| trackingRequired | 422 · TRACKING_REQUIRED · Asigna un repartidor y una dirección antes de enviar. |
| illegalEdge | 409 · INVALID_SHIPMENT_TRANSITION · La transición de estado solicitada no está permitida |

Preservar la exportación pública `allowedOperationalTransition` de `shipments.service.ts` delegando o reexportando desde el módulo generado. Mantener `assertCanOperate` para `assignTracking` cuando siga siendo necesario. `ShipmentsController.changeStatus`, JwtAuthGuard, RolesGuard y `ShipmentStatusRequest` sustentan tipo de entrada, rol y precedencia previa. El UPDATE condicional por versión todavía puede fallar tras la decisión y conserva su propio 409. Se mantienen las invocaciones `audit`, `enqueueStatusChanged`, `detailFromShipment`, los timestamps y el contrato `ShipmentDetailResponse`. `project`, `cancelForOrder`, `assignTracking` y `recordCourierLocation` son oráculos para PP-T04–06 y la proyección inicial. Revertir el commit de integración F05 o restaurar la tabla y los controles originales en el mismo lugar, manteniendo las firmas y repitiendo ambos grupos T-M-01. [Servicio](../../services/logistics-service/src/shipments/shipments.service.ts) · [Controlador](../../services/logistics-service/src/shipments/shipments.controller.ts) · [Tipos](../../services/logistics-service/src/shipments/shipments.types.ts)

### F06 · Inventory

- `InventoryService.toStock` delega exclusivamente la resta de `row.on_hand` y `row.reserved` a `availableStock`. Conserva mapeo de snapshot, fechas y conversión de revisión.
- `InventoryService.enqueueStockEvents` usa `isLowStock(stock.available, stock.reorderPoint)` tras encolar siempre el cambio de stock. Conserva el cliente transaccional y el segundo evento `inventory.low-stock.v1`. `listLowStock` sigue ejecutando el filtro SQL real contra el que se compara el predicado.
- `CreateMovementDto.quantity`, `CreateReservationDto.quantity` y `CreateMovementDto.reorderPoint` emplean las constantes en los mismos `@Min` y `@Max`. Conservar `@Type`, `@IsInt`, `@IsOptional`, `@IsIn(MOVEMENT_TYPES)` y las validaciones del resto del DTO. Evita una segunda validación HTTP con mensajes diferentes. El campo opcional admite la semántica actual de omisión/null; el servicio conserva COALESCE.
- Verificar con las migraciones 001 y 003 que el saldo, la clave compuesta y la revisión cumplen §6. Los límites de entrada de DTO son más específicos que el CHECK SQL de positividad. Reserva, liberación, actualizaciones condicionales, replay y expiración siguen usando las transacciones y los bloqueos existentes. Reversión F06: reponer la resta, comparación y literales de decoradores en su commit de integración y repetir grupos T-M-03. Las filas y revisiones son legibles por ambas versiones.

[Servicio](../../services/inventory-service/src/inventory/inventory.service.ts) · [DTO](../../services/inventory-service/src/inventory/inventory.dto.ts) · [Tipos](../../services/inventory-service/src/inventory/inventory.types.ts) · [Restricciones SQL](../../services/inventory-service/migrations/001_inventory_schema.sql) · [Revisión](../../services/inventory-service/migrations/003_stock_revision.sql)

### F07 · Inventory y Realtime

En `InventoryService.enqueueStockEvents` tipar el objeto `data` con `satisfies StockChangedData` y usar `STOCK_CHANGED_TYPE` al encolar. En el tipo `InventoryDomainEvent` sustituir el literal por `typeof STOCK_CHANGED_TYPE` dentro de la unión que admite también bajo stock. En `InventoryOutboxService.publish` usar `INVENTORY_PRODUCER` para el campo producer; la routing key sigue viniendo de `event.event_type` persistido. Conservar `ensureChannel`, confirmaciones, reclamación, reintentos y soporte de mensajes ya persistidos. Los UUID y timestamps de mensajes reales pertenecen a la ejecución normal, fuera de la generación de archivos.

En `InventoryStockConsumer.connect` utilizar `STOCK_BINDING` al declarar ambos exchanges, colas, argumentos DLX, ambos bindings y `consume`. Tomar los valores del descriptor también en el reintento de conexión, `clearConnection`, límites de `remember/isNewer`, `isEnvelope` y el argumento requeue de `nack`. Conservar validación/deduplicación/orden y la secuencia de ACK de `consume`. `toStockUpdated` mantiene la tolerancia heredada y omite branchName. En `RealtimeEventEnvelope` referenciar por tipo las constantes locales para eventType y producer. En `RealtimeGateway.broadcastStockUpdated` usar `STOCK_BINDING.socketEvent` con el payload existente, mismos controles de origen/identidad y audiencia. No hay importaciones TS entre servicios, ni nuevas variables de despliegue. La prueba de contrato raíz valida conjuntamente las dos salidas.

Revertir el commit de integración de cada servicio y volver a sus constantes originales. Como nombres y opciones de F07 deben coincidir con V0, los despliegues por separado admiten combinación productor viejo/lector nuevo e inversa. Verificar esas dos combinaciones con el mismo mensaje; conservar colas y mensajes pendientes. Ante incompatibilidad de declaración, detener el ensayo y registrar error; borrar la cola principal perdería evidencia y datos. [Outbox](../../services/inventory-service/src/events/outbox.service.ts) · [Consumidor](../../services/realtime-service/src/realtime/inventory-stock.consumer.ts) · [Tipos](../../services/realtime-service/src/realtime/realtime.types.ts) · [Gateway](../../services/realtime-service/src/realtime/realtime.gateway.ts)

## 13. Estrategia de testing

| Fase / grupo | Estímulo | Oráculo y evidencia a obtener |
| --- | --- | --- |
| 04 · esquemas | Seis ejemplos de §8, cabecera incorrecta, campos extra, null inválido, IDs duplicados/ausentes, referencia rota y los negativos de cada piloto | Diagnóstico con etapa y puntero; ningún destino alterado. Validar PSM directamente, aun sin archivo PIM. |
| 04 · M2M | Los tres PIM, incluidas variantes con objetos/conjuntos reordenados | Igualdad profunda con los PSM esperados de §8. Todas las trazas de origen resueltas; guardias no permutables. |
| 04 · M2T y tipos | Emitir desde cada PSM en aislamiento y cargar el TS con Vitest; cotejar tipos de argumentos/resultados y evento con contratos existentes | Salidas compilables; un estado o campo requerido mal tipado falla al compilar. Afirmaciones negativas con `@ts-expect-error`. Probar guards, pares y predicados por ejecución. Chequear el tipo del payload productor y que su proyección satisface `StockUpdatedEvent` aun con revision opcional para el lector. |
| 04 · pipeline | Dos directorios limpios, PSM/TS editado independientemente, salida faltante, resto de archivo, directorio sin permisos de escritura simulado en la capa de E/S | Mismas rutas y SHA-256 con entradas idénticas; check señala cada deriva y no escribe. Fallo de preparación no publica; fallo de reemplazo restaura. Volver a generar recupera el cero de check. |
| 05 · T-M-01-01/02 | Matriz de 25 pares × roles × asignación (nula, propia, ajena), versión actual/antigua, dirección presente/ausente. Incluir faltas simultáneas y ADMIN con dato heredado. Probar PP-T04–06, 404, doble intento concurrente y versión tras asignar | Mismo primer rechazo, status/cuerpo, actor, versión, hito, historial y outbox. En carreras solo una actualización por versión. Contrastar con suites de envíos y autorización existentes y PATCH real aislado. |
| 06 · T-M-03-01/02 | (onHand,reserved)=(7,2) con umbral null,4,5,6; (0,0,0), reservado>físico, cantidades 0/1/1.000.000/1.000.001 y fracciones. Dos cambios bajos consecutivos; reserva simultánea/replay y expiración | Comparar `listLowStock` y outbox con el predicado, INSERT inválido con CHECK y entrada con DTO. Verificar saldo/revisión, auditoría y operación única. En SQL usar datos sintéticos en entorno desechable; un stub de SQL no acredita paridad. |
| 07 · T-M-05-01/02 | Mensaje actual, heredado, duplicado, obsoleto, revisión mayor, payload inválido; caída del publicador y reconexión. Usar parser real y canal instrumentado; luego cambio de stock real en el entorno aislado | Confirm/persistencia y reintento del productor, bind principal y DLQ por clave exacta, ACK a válido/repetido/antiguo, NACK sin requeue a inválido y mensaje en DLQ real. Comparar socket, ausencia de branchName, revisión, audiencia ADMIN/EMPLOYEE, rechazo a CUSTOMER y snapshot después de reconexión. |

**Mutaciones temporales.** Crear un directorio `mkdtemp` por caso, copiar entradas aprobadas, ejecutar los mismos transformadores, guardar hashes y cargar cada módulo desde su ruta única para evitar caché. Ejecutar el mismo estímulo antes y después. F04 acredita la decisión ejecutable; F05–07 repiten la prueba con el consumidor real en una copia desechable. Conservar solo evidencia sanitizada y comprobar que el árbol aprobado pasa `check` y sus hashes iniciales coinciden al cerrar.

| Piloto | Cambio único | Diferencia observable |
| --- | --- | --- |
| M-01 | Cambiar origen de PP-T02 a PENDING en la copia | Con ADMIN, versión correcta y seguimiento completo, PACKING→SHIPPED pasa de permitido a illegalEdge. La tabla y su hash cambian. La suite de paridad detecta la divergencia; en aislamiento se puede observar también el PATCH. |
| M-03 | `low[1]` de le a lt | Disponible 5 y umbral 5 cambian true→false; el emisor pasa de ≤ a <. En integración el evento de bajo stock diferiría del filtro SQL inclusive. Restaurar le y exigir coincidencia. |
| M-05 | Cambiar solo el nombre de suscripción a `inventory-stock-prueba` | `connect` debe declarar, enlazar y consumir la cola temporal derivada (también cambia su DLQ). Capturar argumentos del canal y comprobar que la cola original ya no es el argumento de consume. Como negativo independiente, adulterar solo una routing key en el PSM: el validador debe rechazarla antes de emitir. |

No introducir opciones de prueba en el modelo de producción. La prueba temporal de topología utiliza un canal instrumentado o un broker desechable aislado, nunca bindings reales compartidos.

## 14. Trazabilidad

La [matriz de trazabilidad](MATRIZ_TRAZABILIDAD.md) conserva RF/RN/RNF, UML y grupos T-M existentes. Cada fila de F03 identifica metamodelo, archivo PIM, función M2M, PSM, emisor, salida y consumidor futuro mediante las convenciones de §10. El id de regla se conserva en las claves/tuplas del PSM y en el comentario del bloque generado. Para efectos que siguen manuales, la traza termina en el consumidor existente y su prueba de paridad. Ejemplo: RF-10 → RN-01 → M-03/INV-04 → M-03.pimSchema → M-03.json (PIM) → M-03.m2m.toPsm → M-03.json (PSM), functions.isLowStock → M-03.m2t.emit → stock-rules.generated.ts → InventoryService.enqueueStockEvents → T-M-03-01 → resultado por SHA.

En cada resultado futuro registrar `sha, fase, piloto, requisito, reglaIds, caso, fixture, comando, exitCode, esperado, observado, hashes, rutasEvidencia`. Los hashes son pares ruta relativa/SHA-256; una evidencia ausente u omitida queda marcada como tal. Usar fixtures sintéticos y normalizar IDs dinámicos por correspondencia al comparar. Enlazar resultado desde la fila ya existente. La traza es comprobable buscando el ID en PIM/PSM/TS, resolviendo ruta y símbolo de consumo y enlazando el caso ejecutado a la revisión. Un nombre de archivo de prueba acredita diseño, solo una ejecución acredita resultado.

## 15. Riesgos y pendientes

### HTTP 409 abierto · puerta de entrada a F05

En V0, la suite adicional `principal` obtuvo **dos veces** 409 al iniciar empaque donde esperaba 200. Cada corrida registró 3 aprobados, 1 fallido y 3 omitidos por serialización. El test ADMIN localiza el envío por orden, guarda la asignación y solicita PACKING. La asignación incrementa versión aun conservando PENDING. El status por sí solo no identifica la rama de rechazo. La versión, el estado inicial y la carrera de actualización son hipótesis que requieren datos. [Ejecuciones V0](evidencias/v0/README.md#suite-playwright-principal) · [Caso original](../../e2e/principal/flows.spec.ts)

Antes de integrar código generado: reproducir el flujo original en V0 aislada, identificar fixture/orden/envío con alias, capturar en secuencia el GET inicial, petición y respuesta de asignación, PATCH de estado y su cuerpo/code, versión leída/enviada/persistida, actor, propietario, historial y conteo de eventos. Repetir con fixture nuevo y una variante sincronizada que espere el éxito de la asignación y lea su versión, conservando intacto el caso original. Determinar (a) conflicto de negocio si la solicitud realmente era obsoleta o la arista ilegal, (b) problema de fixture/sincronización si el cliente de prueba envía datos desfasados y el flujo válido funciona, o (c) defecto de producto si una petición vigente y válida falla o el cliente normal reutiliza versión antigua. Pueden coexistir (a) y (b)/(c); registrar causa primaria, evidencia y propietario. Si falta el cuerpo o no se reproduce, registrar indeterminado y mantener bloqueada la integración. Un defecto funcional requiere tratamiento aparte. F04 puede diseñar y probar las dos ramas de 409 con fixtures.

### RNF-09 · objetivos propuestos, sujetos a aprobación

Histórico de octubre (`2ea6dbe`): 1.074 solicitudes de estabilidad, 0 errores y p95 87 ms. Medición de F01 en V0 (`fc297e3`): 1.080 solicitudes, 0 errores, p95 29 ms en 30 min; en 12 ventas con actualización visible, p95 1.040 ms frente a 3.000 ms del escenario. Son poblaciones, fechas y equipos identificables. En F03 se consultaron esos resultados. V1/V2, retención efectiva y tiempos de recuperación siguen pendientes de medición. [Histórico](../verification-fases-7-9-summary.json) · [Medición V0](evidencias/v0/README.md#certificación-de-integración)

| Dimensión | Objetivo cuantitativo **propuesto** | Método y motivo |
| --- | --- | --- |
| Latencia de stock visible | p95 ≤ 3.000 ms en la misma serie de 12 ventas | Reusar presupuesto del escenario existente. Medir desde el inicio de la solicitud HTTP de venta hasta el cambio visible en la celda de disponible del dashboard, con los mismos puntos de captura del harness. Conservar la serie, ordenarla y tomar el elemento ⌈0,95n⌉. |
| Disponibilidad durante ensayo | 1.080/1.080 respuestas esperadas en 180 rondas de 30 min | Repetir carga y endpoints del gate V0, registrar timeouts y no esperadas como fallos, porcentaje = éxitos/intentadas ×100. El objetivo se limita a esa ventana. |
| Retención de ubicación | En la proyección de Logistics, máximo **1** ubicación actual por repartidor. Para antigüedad, proponer **24 h después del cierre de la entrega** como límite a evaluar para la última señal sin otra entrega activa | El primer valor refleja el modelo de última posición. El plazo es una hipótesis de minimización para un ciclo diario, pendiente de decisión del responsable. Usar coordenadas sintéticas, reloj controlado y consultas a T−1 s, T y T+1 s; inventariar por separado fila, eventos/outbox, DLQ, logs y copias con sus propios plazos. La frescura visual de cinco minutos no demuestra borrado. Documentar brecha si V0 conserva datos. |
| Recuperación | Para copia coordinada: RPO de **0 operaciones confirmadas antes del punto de corte** en el conjunto de fixtures. RTO candidato ≤ mediana de tres restauraciones V0 equivalentes, en segundos | Elegir snapshot/broker coordinados con escrituras detenidas, registrar corte, última operación recuperada y pérdidas posteriores por separado. Cronometrar desde inicio de recuperación hasta salud y primer recorrido correcto de los tres pilotos, con idéntico dataset/equipo; comparar medianas y guardar las series. El RTO numérico absoluto se fija tras medir V0. |

Antes de la campaña, acordar alcance/umbrales con el responsable académico. Registrar hardware, imágenes, versiones, calentamiento, concurrencia, orden, unidades, fecha y errores. Repetir la misma carga en aislado por revisión. Publicar valores ausentes como pendientes. La propuesta de retención no autoriza implementar purgas ni alterar la política vigente.

### RNF-10 · equivalencia entre revisiones

Fijar V0 por el SHA del estado del proyecto. En este diseño V1 designa al candidato con los tres pilotos integrados antes del refactor; V2 al candidato posrefactor. Registrar SHA/árbol reales cuando existan. Comparar V0↔V1, V1↔V2 y V0↔V2 con fixtures, reloj, roles, versiones, configuración y fuentes visuales iguales. Repetir los T-M-* de §13 y los recorridos autorizados. Comparar códigos y mensajes HTTP, shapes/nulls/omisiones, estado, versiones y deltas, actor, auditoría y outbox, orden por agregado, revisión y eventos visibles. Normalizar solo UUID, fechas y correlaciones variables mediante un mapeo explícito que preserve igualdad entre referencias, orden y número de efectos.

Para apariencia, reproducir las tres escenas `m-01-pick-pack.png`, `m-03-reabastecimiento.png` y `m-05-agotado-realtime.png` con el mismo viewport, DPR, navegador/fuentes, idioma, zona horaria y fixture del escenario. Verificar hashes de referencia. Esperar fuentes, datos y señal visible, controlar reloj y animaciones. Comparar controles, textos, permisos, disposición y estados de carga/error con aserciones de navegador y diferencias de píxeles. Guardar PNG original/candidato/diff y conteo de píxeles; primera comparación sin tolerancia. Una máscara para un valor realmente variable debe quedar justificada y repetirse en las tres revisiones. Diferencia sin explicar, 409 indeterminado o caso omitido impide certificar equivalencia en ese recorrido. Una captura disponible no acredita el caso serial omitido. [Capturas V0](evidencias/v0/capturas/SHA256SUMS)

## 16. Criterios de aceptación

| Hito | Evidencia exigida |
| --- | --- |
| Diseño F03 | Tres pares completos PIM/PSM, metamodelos y diagnósticos, reglas de mapeo, cuatro salidas locales con sus consumidores, inventario, CLI y plan de prueba especificados. Matrices y registro al día, punto de control F02 recuperable. |
| Infraestructura F04 | Cinco comandos con semántica de §11. Validación independiente de los seis modelos. Dos generaciones con los mismos siete archivos idénticos en bytes, detección de alteración/ausencia/extra, negativos y tres mutaciones detectados, tipos compatibles, pruebas dirigidas verdes y evidencia por SHA. Los servicios aún usan su implementación V0. |
| Integraciones F05–07 | Puerta del 409 caracterizada antes de F05. Cada import local se ejecuta en el punto real, con equivalencia de contratos y reversión comprobable. M-05 comprueba interoperabilidad entre versiones por separado. |
| Equivalencia posterior | Evidencias de comportamiento y capturas para las tres revisiones, diferencia explicada o bloqueante, valores de RNF-09 medidos frente a objetivos aprobados y decisión registrada para RNF-10. |

## 17. Instrucciones para implementar la fase 04

1. Partir de esta revisión en su propia rama de fase, confirmar lockfiles, estado y las tres fichas. Registrar SHA y herramientas locales. El cambio autorizado de F04 se limita al inventario de infraestructura de §10.
2. Crear esquemas comunes y tres pares de esquemas/especificaciones semánticas. Transcribir al PIM los tres bloques de entrada; usar los tres bloques de salida como oráculo independiente de M2M. Incluir los negativos de §8.
3. Implementar los tres M2M con perfil v1 y comprobación de procedencia. Serializar, releer y validar PSM sin la entrada original. Contrastar igualdad semántica y bytes canónicos.
4. Implementar los tres emisores sobre PSM, con cuatro destinos cerrados. Añadir LF por ruta, CLI y scripts. Comprobar que los módulos generados solo necesitan el TypeScript local. No conectar aún métodos de NestJS.
5. Ejecutar la secuencia de edición de §11 y las pruebas de §13 solo para infraestructura, incluyendo mutaciones temporales, tipos y control de archivos extra. Repetir check desde checkout limpio con los artefactos versionados. Capturar códigos reales, rutas y huellas.
6. Actualizar estas matrices, evidencias y estado por revisión. Entregar F04 con la investigación del 409 asignada como puerta de F05 y las mediciones de RNF para sus fases. Los resultados de esta especificación son de diseño.
