# Diseño previo de F11

Punto de partida c47d84fd828f8c4831e02a33a0fcad16fcce74c8, árbol 8337ea676ffbd4eba5704269fb092d3d160d04e9. Referencia funcional V1 6ef0b35b661edf74b1cd680c79945353890cba2f, árbol 1345a9df168f24b43b316b7cb694c40f8d876802.

## Decisión

La opción 1 de la auditoría proponía aislar transiciones y alinear la ayuda web. F05 ya aisló la decisión operativa en la política generada. La frontera que sigue mezclada en Logistics es el mapeo de filas de envíos, historial y repartidores con el acceso a datos y la orquestación. Se aplica a esa frontera la técnica de la opción 3 de la auditoría, extraer mapeos y predicados. La extracción en Inventory tendría un alcance mayor sobre stock, SQL y eventos de dos pilotos. La separación de Pricing tendría más combinaciones de ordenación, redondeo, tiempos y consumidores. Logistics ofrece oráculos dirigidos para las guardias, las escrituras y la UI, y permite revertir un solo commit funcional.

## Estado y diseño

ShipmentsService acopla DB, outbox, directorio de identidad y política M-01. Además de orquestar, define las formas de filas pg, convierte números y fechas, filtra artículos heredados, oculta datos de actores y arma ubicación y tracking. Sus métodos detail, list, assigned, assignTracking, changeStatus, recordCourierLocation y courierLocation alcanzan estas conversiones. Hay tres comprobaciones iguales de presencia de coordenadas y fecha. Cada llamada debe mantener su tratamiento particular de la ubicación ausente.

Separar las formas de fila y las conversiones en un módulo TypeScript con imports de tipo, sin Nest ni E/S. El servicio conserva el orden de consulta y mapeo, decide quién recibe tracking y selecciona el mismo error para cada endpoint. Mantener el export histórico trackingFreshness. Conservar las conversiones de fecha también para el outbox, con la misma evaluación y orden de propiedades.

El contrato incluye canales nulos antiguos, decimales pg, campos y orden del arreglo items, fechas ISO, coordenadas cero, MANUAL para origen ausente, frescura, transiciones ordenadas, actor nulo para CUSTOMER y tracking omitido cuando corresponde. Los límites transaccionales, FOR UPDATE, control de versión, auditoría, encolado, compensación, ACK/NACK y el consumidor de la política generada quedan en su sitio. El cambio tampoco afecta los controladores, DTO, vistas, migraciones ni binding.

## Puertas fijadas antes de editar

1. Ejecutar sobre V1 los 17 casos de Pick & Pack dentro de Logistics, la suite completa del servicio, contratos relevantes, MDD, lint, tipos y build. Cubrir la brecha de formas, privacidad y semántica de ubicación con pruebas en las entradas públicas y oráculos iguales en ambas revisiones.
2. Reusar los casos Playwright de F10 de entrega y venta física con socket en bases y broker desechables. Comparar las observaciones de proceso y los registros elegidos de HTTP, PostgreSQL y RabbitMQ. Dejar en F12 la matriz y el contraste visual integral.
3. Medir en el servicio y el módulo extraído (si existe) decisiones sintácticas, profundidad de control y tamaño. Exigir una sola definición de disponibilidad de ubicación y una frontera de conversión que pueda invocarse sin instanciar el servicio ni acceder a DB, outbox o directorio. Mostrar decisiones de todo el alcance para distinguir eliminación de duplicación de traslado de código.
4. Conservar los archivos generados y la llamada a evaluateChangeStatus. Confirmar el diff de producción y revertir el commit funcional si falla la equivalencia. No introducir un registro de proveedores, una capa de repositorio ni una dependencia de paquete.
