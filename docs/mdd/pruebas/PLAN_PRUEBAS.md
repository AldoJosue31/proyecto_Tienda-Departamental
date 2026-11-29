# Plan formal de pruebas · Fase 09

## 1. Objetivos

Comprobar requisitos de la tienda mediante casos reproducibles, con un oráculo verificable, prioridad, nivel de prueba, resultado observado y evidencia por revisión. Detectar especialmente pérdida de stock, operaciones indebidas, duplicados, estados incoherentes y una recuperación incompleta. El cierre de la actividad de QA y el dictamen del producto se registran por separado.

## 2. Alcance

RF-01–RF-17 y RNF-01–RNF-10 según la [auditoría, §8](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales). Se incluyen web, diez servicios, modelos M-01/M-03/M-05, contratos, integración y regresiones F05–F08-C. La campaña de perfiles en navegador tiene su propia fase 10. [Trazabilidad](../MATRIZ_TRAZABILIDAD.md#cobertura-formal--fase-09)

## 3. Estrategia

Ejecutar primero los casos reproducibles de mayor impacto con Vitest, sus contratos y dobles deterministas. Conservar los casos de navegador e integración con su expediente y SHA. Una aserción estática sobre código comprueba estructura y conexiones, y una prueba con dobles comprueba las interacciones instrumentadas. Para persistencia, topología efectiva y UI, el oráculo requiere observaciones del sistema desplegado. El catálogo distingue esos niveles.

Resolver oráculos en este orden: requisito y reglas de negocio, contrato público, modelo canónico o restricciones SQL, evidencia revisada de paridad V0/V1. Si dos fuentes discrepan, registrar la diferencia y hacer visible la hipótesis. El código sirve para elegir ramas y puntos de observación.

## 4. Entorno

La copia funcional parte de fbd932c, cotejada con 6ef0b35 fuera de docs/mdd. Los ensayos locales usan Windows, Node y dependencias versionadas en copia temporal. Para pruebas reales se requieren Compose aislado, puertos de loopback, bases y broker exclusivos, Mailpit o proveedor simulado y Chromium. Toda prueba de ubicación usa coordenadas ficticias. Consultar los recursos y el espacio libre antes, durante y después de cualquier operación pesada. Si la proyección deja menos de 10 GiB libres en C:, detener la operación y reevaluar. [Entorno observado](../evidencias/f09/README.md#entorno-y-reproducción)

## 5. Roles y responsabilidades

El agente principal posee el plan, selecciona ejecuciones, verifica la base Git, revisa oráculos y resultados y registra el cierre. El agente tester revisa de forma independiente Auth, CRM y Notification, propone casos y ejecuta las suites asignadas. El responsable del producto decide severidad operativa, aceptación de riesgos y autorización de fases. [Participación](INFORME_AGENTE_TESTER.md)

## 6. Técnicas de diseño

| Técnica | Ejemplo de la tienda | Oráculo |
| --- | --- | --- |
| Partición de equivalencias | AUT-02 separa cliente público válido, entrada inválida y rol privilegiado; INV-02 distingue cantidad entera válida, fuera de rango y fraccionaria. | Contrato de cuentas y límites de M-03. |
| Valores límite | INV-01 usa disponible 5 frente a umbrales 4, 5 y 6, más cero y umbral nulo. INV-02 usa 0, 1, 1 000 000 y 1 000 001. | INV-03/04/05 y matriz SQL independiente. |
| Tabla de decisión | PP-02 y PP-03 prueban propiedad, versión, actor de entrega, datos de despacho y transición. | M-01 y contrato de operaciones. |
| Transición de estados | PP-01 usa PENDING → PACKING → SHIPPED → DELIVERED y PP-04 el terminal CANCELLED. | PP-T01–06 y estado persistido. |
| Caja negra | PED-03 observa el rechazo al leer un pedido ajeno al cliente y conserva su control positivo con el propietario. | Contrato de Orders y RNF-01. |
| Caja blanca | EVT-05/06/07 fijan el orden entrega, restitución, confirm y ACK/NACK con promesas controladas. | Contrato de compensación, RNF-04 y expediente F08-C. |
| Riesgos | INV-03 se prueba antes de comprobaciones visuales por el impacto de vender dos veces la última unidad. | RN-01/03, reserva única y saldo verificable. |
| Derivación de modelos | INV-01 toma el predicado inclusivo del PIM; EVT-01 deriva clave y cola del modelo arquitectónico y coteja el contrato. | M-03, M-05 y contraste de los pilotos. |

Orden de decisión en M-01 para el comando de estado con un envío existente y un cuerpo válido. Cada fila conserva los hechos de la anterior que habilitan la evaluación siguiente.

| Rol y propiedad | Versión vigente | Actor de entrega | Datos de despacho | Pareja permitida | Salida |
| --- | --- | --- | --- | --- | --- |
| No | Cualquiera | Cualquiera | Cualquiera | Cualquiera | 403, sin cambio |
| Sí | No | Cualquiera | Cualquiera | Cualquiera | 409 de versión, sin cambio |
| Sí | Sí | No | Cualquiera | Cualquiera | 403 de entrega, sin cambio |
| Sí | Sí | Sí o no aplica | No | Cualquiera | 422, sin cambio |
| Sí | Sí | Sí o no aplica | Sí o no aplica | No | 409 de transición, sin cambio |
| Sí | Sí | Sí o no aplica | Sí o no aplica | Sí | Transición y un conjunto de efectos |

## 7. Datos de prueba

Usar cuentas sintéticas activas, pendientes, deshabilitadas y clientes distintos para propiedad. No reutilizar pedidos o claves entre casos. Fijar reloj en expiración y segmentación, producto/variante/sucursal independientes, existencias de 0/1/varias unidades y revisiones crecientes. Usar claves repetidas de forma deliberada solo para replay e idempotencia. Cada caso indica los valores y el requisito. Los registros de evidencia excluyen claves privadas, cookies y datos personales.

## 8. Riesgos

Sobreventa, restitución duplicada o perdida, autorización entre perfiles, pérdida del ACK, regresión de revisión en Realtime y estados terminales son riesgos de integridad. La ventana de Pick & Pack tiene contención por versión y sigue abierta. Las pruebas con aserciones estáticas, proveedores simulados o sin ejecución contemporánea en stack tienen alcance limitado. RNF-09 conserva metas, retención y restauración coordinada pendientes, y RNF-10 conserva la evaluación V0/V1/V2.

## 9. Priorización

P0 cubre integridad de stock/dinero, autorización, transición crítica y liquidación de mensajes. P1 cubre operaciones habituales, guardias secundarias y regresión visible. P2 cubre compatibilidad, mecanismos de rendimiento o evaluación académica diferida. La prioridad del caso ordena la campaña. La severidad del defecto mide su impacto observado.

## 10. Criterios de entrada

Revisión y árbol identificados, fuentes de oráculo disponibles, comandos reproducibles y fixtures sintéticos. Para navegador o servicios reales, comprobar además imágenes compatibles, puertos y recursos exclusivos, credenciales separadas, estado de Docker y espacio libre.

## 11. Criterios de salida

Plan, catálogo con estados y trazas, selección ejecutada, evidencias con códigos, informe del agente revisado, defectos clasificados y perfiles preparados. Un caso de producto queda aprobado solo para la frontera y datos observados. Una brecha de cobertura, un hallazgo o una prueba bloqueada queda explícita y se evalúa por impacto.

## 12. Gestión de defectos

Asignar ID, requisito, revisión, severidad, prioridad, categoría, reproducción, esperado, obtenido y evidencia. Distinguir producto preexistente, regresión, error de prueba, discrepancia contractual o entorno. Asociar seguimiento concreto a los casos afectados. [Registro](REGISTRO_DEFECTOS.md)

## 13. Trazabilidad

Cada caso CT-F09 enlaza requisito original, modelo o UML, fuente del oráculo, automatización, resultado y defecto cuando aplica. Mantener enlaces desde [trazabilidad](../MATRIZ_TRAZABILIDAD.md#cobertura-formal--fase-09) y [cumplimiento](../MATRIZ_CUMPLIMIENTO.md#evidencia-añadida-en-fase-09).

## 14. Limitaciones

Las pruebas con dobles se ejecutan sin efectos sobre el stack principal. Las series históricas conservan sus propios denominadores y SHA. En esta fase se reutiliza F08-C para la certificación, la prueba RabbitMQ/PostgreSQL real y el navegador del gate. La simulación F10, accesibilidad integral, objetivos operativos y equivalencia completa tienen evidencia aún pendiente.

## 15. Estrategia de automatización

Reusar Vitest y node:test para servicios, reglas, contratos y guardias. Ejecutar el nuevo archivo de Inventory por sí mismo y conservar el resultado de la suite a la que pertenece. Usar Playwright para recorridos con efecto observable y datos aislados. Los casos que dependen de tiempos deben esperar señales de aplicación, transacciones o ACK, con un límite explícito. Promover una prueba automatizada si cubre una brecha concreta. [Inventario y comandos](../evidencias/f09/README.md)

## Perfiles para F10

Perfiles operativos y roles reales se relacionan a continuación. EMPLOYEE es un único rol para caja, inventario, preparación y reparto. La asignación vigente y el estado del envío condicionan acciones de reparto. Un visitante carece de sesión. Cada perfil tendrá un conjunto de datos independiente en el stack desechable.

| Perfil operativo | Rol o estado real | Objetivos | Restricciones | Datos mínimos | Casos CT-F09 |
| --- | --- | --- | --- | --- | --- |
| Visitante | Sin sesión | Buscar, filtrar y añadir a bolsa | Catálogo público; rutas privadas exigen sesión | Tres productos, facetas y bolsa vacía | CAT-01, BOL-01, AUT-02 |
| Cliente recién registrado | CUSTOMER pendiente | Confirmar correo y continuar hacia inicio de sesión | Desafío vigente y cuenta sin uso normal hasta verificar | Correo sintético, Mailpit, enlace vencido/consumido de control | AUT-02, AUT-03, AUT-06 |
| Cliente autenticado | CUSTOMER activo | Comprar, leer pedidos propios y cancelar uno elegible | Sin caja ni datos de otros clientes; cancelación condicionada a logística | Bolsa, sucursal, variante, pedido propio y ajeno | BOL-02, PED-01, PED-03, PED-04 |
| Cliente que intenta comprar sin disponibilidad | CUSTOMER activo | Ver rechazo claro y preservar la bolsa y el saldo | Stock cero o insuficiente; sin confirmación de venta | Variante agotada y variante de control, una unidad solicitada | PED-02, PED-05, INV-03 |
| Cajero | EMPLOYEE habilitado | Emitir ticket físico con y sin cliente opcional | Precio de servidor, sucursal y stock compartidos; sin envío automático | Identidad de caja, dos tickets independientes, cliente opcional | VEN-01, VEN-02, VEN-03 |
| Encargado de inventario | EMPLOYEE habilitado | Registrar movimiento, revisar bajo stock y límites | Operaciones de stock autorizadas; la reserva interna utiliza identidad de servicio | Variante/sucursal, existencias 0/4/5/6, puntos 5 y nulo | INV-01, INV-02, INV-03, INV-04 |
| Preparador de pedidos | EMPLOYEE habilitado | Avanzar la preparación con versión vigente | Envío elegible y permisos; respeta asignación, transición y versión | Envío PENDING, dirección sintética, versión anterior y actual | PP-01, PP-02, PP-03, PP-06 |
| Repartidor asignado | EMPLOYEE habilitado y asignado | Publicar ubicación ficticia y confirmar entrega | Envío propio; publicación y entrega según estado | Un envío SHIPPED asignado, coordenadas emuladas, lista con un envío | PP-05, PP-07, UBI-01 |
| Repartidor no asignado | EMPLOYEE habilitado con asignación diferente | Comprobar rechazo al operar un envío ajeno | No apropiarse ni publicar como un tercero | Dos empleados habilitados y envío asignado al otro | PP-02, PP-05, UBI-01 |
| Administrador | ADMIN activo | Gestionar catálogo y empleados, revisar dashboard y lanzar campaña | Respetar versión, asignación, audiencia y clave explícita de campaña | Usuarios, productos, registros recientes/inactivos, cupones sintéticos | AUT-04, CAT-02, EVT-09, SEG-01, SEG-02, ANA-01 |
| Usuario sin permisos | CUSTOMER activo para operación o EMPLOYEE deshabilitado | Comprobar controles de rol y revocación | Ruta privada o suscripción de operación sin permiso; sesión revocada según contrato | Sesión CUSTOMER, otra EMPLOYEE deshabilitada y URL operativa | AUT-01, AUT-04, VEN-02, EVT-04, EVT-09 |

Los casos de crecimiento de stock, entrega y campaña necesitan lotes de fixtures independientes. Los ensayos negativos de F09 orientan los guiones de F10. La simulación completa conserva su autorización separada.
