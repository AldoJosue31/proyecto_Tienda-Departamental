# Simulación de usuarios · Fase 10

## Objetivo y metodología

Recorrer la tienda desde once perfiles ficticios mediante Chromium y Playwright sobre una instancia aislada de V1. El agente principal asignó los escenarios, seleccionó suites existentes, preparó datos sintéticos, analizó los primeros resultados y reconfirmó los dos recorridos que necesitaban esperar señales de aplicación. Los clics, formularios y cambios de estado se ejecutaron con Playwright. HTTP, WebSocket y PostgreSQL sirvieron para confirmar permisos y efectos. Los [prompts por perfil](../evidencias/simulacion-usuarios/prompts-perfiles.md) guiaron la selección y revisión. Hubo **un agente principal y cero subagentes de F10**.

## Entorno y revisión

Rama local `feature/mdd-fase-10-simulacion-usuarios`, base F09 `5b38469`. El stack se construyó del archivo Git de la revisión funcional `6ef0b35b661edf74b1cd680c79945353890cba2f`, árbol `1345a9df168f24b43b316b7cb694c40f8d876802`. Se añadieron únicamente archivos de ensayo y documentación. `8f1d44b` separa la corrección de la aserción de cookies.

Docker Desktop 29.9.3, proyecto aislado `departamental-five-phases` con Bind en loopback, subredes propias, volúmenes independientes y credenciales sintéticas. Se reutilizaron las imágenes de infraestructura y las capas compatibles. Las 12 imágenes locales de aplicación diferían de las registradas para la revisión certificada en F08-C. Se construyeron sus equivalentes aislados desde la fuente verificada usando la caché del motor. Web 3105, Gateway 8005 y Mailpit 18025, junto con las bases de comprobación de Compose. El primer arranque se detuvo por salud de RabbitMQ; el broker se recuperó tras un reinicio automático y la segunda invocación validó los 24 contenedores. [Construcción](../evidencias/simulacion-usuarios/f10-build.log) · [Arranque de reconfirmación](../evidencias/simulacion-usuarios/f10-up-retry.log) · [Imágenes y montajes](../evidencias/simulacion-usuarios/f10-runtime.log)

## Matriz de resultados por perfil

**Resultado de campaña** 11 de 11 perfiles completos en el alcance de sus guiones. 8 casos Playwright comerciales y operativos únicos aprobados, más 5 controles independientes del oráculo de cookies. Los reintentos y los casos de varios perfiles se cuentan una vez por escenario automatizado. Resultado final por perfil: 11 APROBADO, 0 FALLIDO, 0 BLOQUEADO, 0 NO EJECUTADO y 0 NO APLICABLE. El estado de los casos F09 diferidos se conserva en la sección siguiente.

| Perfil y permiso real | Acción y resultado esperado | Resultado obtenido | Casos F09 y evidencia |
| --- | --- | --- | --- |
| USR-01 Visitante sin sesión | Buscar desde el catálogo, aplicar facetas, ver variantes y comprobar acceso restringido. | Filtros de categoría y marca aplicados, selector abierto y Operaciones redirigió a login. | CAT-01, AUT-01 · [Captura](../evidencias/simulacion-usuarios/USR-01/vista.png) |
| USR-02 CUSTOMER pendiente | Registrar, recuperar el correo de Mailpit, probar la frontera pendiente, confirmar e iniciar sesión. | Flujo SMTP de cuentas aprobado; apertura sin consumir el enlace, confirmación explícita, compra con bolsa recuperada y ambas cookies HttpOnly. | AUT-02, AUT-03, AUT-06, BOL-02 · [Captura](../evidencias/simulacion-usuarios/USR-02/confirmar-correo.png) · [Suite](../evidencias/simulacion-usuarios/verification-accounts-browser.json) |
| USR-03 CUSTOMER activo | Cambiar cantidad, comprar en sucursal y abrir detalle propio. | Compró dos unidades con HTTP 201, abrió detalle; una reserva de cantidad 2 consta COMMITTED. El caso separado verificó que dos cuentas mantienen bolsas independientes. | BOL-01, BOL-02, PED-01, PED-03 · [Captura](../evidencias/simulacion-usuarios/USR-03/vista.png) · [Reservas](../evidencias/simulacion-usuarios/f10-reservations.json) |
| USR-04 CUSTOMER con última unidad | Pedir dos con saldo uno, realizar un control válido y pedir con saldo cero. | 409 y mensaje visible en ambos rechazos. Stock y revisión se preservaron al rechazar. El control de una unidad agotó la existencia; reservas activas cero. | PED-02, PED-05, INV-01 · [Cantidad superior](../evidencias/simulacion-usuarios/USR-04/cantidad-superior.png) · [Agotado](../evidencias/simulacion-usuarios/USR-04/agotado.png) · [Saldos](../evidencias/simulacion-usuarios/USR-04/efectos.json) |
| USR-05 Cajero EMPLOYEE | Registrar un ticket físico desde Caja y cotejar efectos. | HTTP 201, ticket PHYSICAL/CONFIRMED, una unidad descontada, cero envíos. La interfaz mostró la confirmación del ticket. | VEN-01, VEN-03 · [Captura](../evidencias/simulacion-usuarios/USR-05/vista.png) · [Persistencia](../evidencias/simulacion-usuarios/USR-05/efectos.json) |
| USR-06 Inventario EMPLOYEE | Buscar SKU, recibir una unidad y fijar punto igual al disponible. | La interfaz aumentó la cantidad en una unidad y mostró Reabastecer al alcanzar el punto inclusivo. Validación de escritorio y móvil. | INV-01, INV-04, CAL-02 parcial · [Escritorio](../evidencias/simulacion-usuarios/USR-06/reabastecimiento.png) · [Móvil](../evidencias/simulacion-usuarios/USR-06/reabastecimiento-movil.png) |
| USR-07 Preparador EMPLOYEE | Esperar asignación, rechazar salto inválido y empacar/despachar en UI. | ADMIN asignó. EMPLOYEE obtuvo 409 para PENDING → SHIPPED con versión vigente y datos completos; luego persistieron PACKING y SHIPPED por botones. | PP-01, PP-02, PP-03 · [Tablero](../evidencias/simulacion-usuarios/USR-07/vista.png) · [Resultado](../evidencias/simulacion-usuarios/USR-07/efectos.json) |
| USR-08 Repartidor EMPLOYEE asignado | Publicar DEMO, entregar y mantener el acuse cuando se vacíe su lista. | Publicación de ubicación aceptada, DELIVERED versión 5 y acuse visible tras la salida del último envío de la lista. | PP-05, PP-07, UBI-01 · [Acuse](../evidencias/simulacion-usuarios/USR-08/vista.png) · [Persistencia](../evidencias/simulacion-usuarios/USR-08/efectos.json) |
| USR-09 Repartidor EMPLOYEE no asignado | Consultar su lista de entregas e intentar confirmar la entrega ajena. | Su espacio personal estaba vacío y el backend devolvió 403. La lectura del tablero general de operación corresponde a los permisos del rol compartido. | PP-02, PP-05 · [Vista](../evidencias/simulacion-usuarios/USR-09/vista.png) · [Guardia](../evidencias/simulacion-usuarios/USR-09/efectos.json) |
| USR-10 ADMIN | Abrir Dashboard, observar la venta efectuada desde otro contexto y confirmar actualización sin recargar. | Llegó una trama stock.updated de la variante y el disponible bajó una unidad en la celda. Observación desde un contexto distinto del cajero. | EVT-01, EVT-09, ANA-01 · [Dashboard](../evidencias/simulacion-usuarios/USR-10/vista.png) · [Evento](../evidencias/simulacion-usuarios/USR-10/efectos.json) |
| USR-11 CUSTOMER sin permisos operativos | Visitar Dashboard, comprobar las fronteras operativas, intentar suscribirse y salir mediante el menú. | Página prohibida, 403 de consulta de envíos y de caja. Socket.IO rechazó la suscripción con UNAUTHORIZED. El cierre eliminó las cookies y la página privada exigió login. | AUT-01, VEN-02, EVT-09 · [Vista](../evidencias/simulacion-usuarios/USR-11/vista.png) · [Resultados](../evidencias/simulacion-usuarios/USR-11/efectos.json) |

[Perfil principal, reporte sanitizado](../evidencias/simulacion-usuarios/f10-final-profiles.json) · [Suite de cuentas](../evidencias/simulacion-usuarios/verification-accounts-browser.json) · [Suite de inventario y aislamiento de bolsa](../evidencias/simulacion-usuarios/verification-phases-seven-browser.json)

## Aserción de cookies y defectos

El experimento aislado de Chromium reprodujo los tres falsos positivos de F09-QA-A01 con cookies reales del contexto de prueba. La aserción corregida falló según lo esperado cuando faltó acceso, renovación o ambas, y cuando ambas carecían de HttpOnly. Aprobó con las dos cookies exigidas y protegidas. La suite real de registro también aprobó con la corrección del mismo oráculo. No hubo cambios de autenticación ni de seguridad en producción. [Cinco controles](../evidencias/simulacion-usuarios/cookies-chromium.json) · [Código del oráculo](../../../e2e/accounts/session-cookie-assertion.ts)

Los primeros fallos de los guiones correspondieron a la espera de ubicación DEMO y a la navegación antes de que terminara el cierre de sesión. Se ajustaron los guiones para esperar la respuesta de ubicación y la salida efectiva de las cookies. Ambas reconfirmaciones aprobaron. El arranque inicial fallido queda como incidencia de entorno recuperada. No se confirmó un nuevo defecto funcional. F09-CRM-01 y la ventana de concurrencia de Pick & Pack siguen abiertos. La campaña no disparó correos de CRM. [Diagnóstico](../evidencias/simulacion-usuarios/f10-diagnostico.json) · [Registro de defectos](REGISTRO_DEFECTOS.md#seguimiento-de-fase-10)

## Casos pendientes de F09

| Clasificación de F10 | Casos de F09 | Resultado |
| --- | --- | --- |
| Recuperados con aprobación independiente | AUT-06, BOL-02, PED-02, PP-07, CAL-03 | Chromium, guardias, persistencia y stack confirmados según la matriz. |
| Aporte parcial | CAL-02, VEN-01, EVT-09 | Inventario en móvil/escritorio y navegación. Caja sin cliente aprobada, variante con cliente opcional pendiente en navegador. ADMIN y CUSTOMER contrastados en Socket.IO, conexión anónima pendiente. |
| Fuera del recorrido de perfil o con prerrequisito pendiente | AUT-05, PP-06, EVT-03, EVT-08, SEG-03, CAL-01, CAL-04, CAL-05 | No se ejecutaron controles completos. La ventana interactiva, rechazo de eventos inválidos, recuperación de broker durante una cancelación, igualdades de CRM, auditoría externa, metas de RNF-09 y V2 permanecen según su estado anterior. |

AUT-07 conserva su fallo histórico. El oráculo nuevo tiene evidencia F10 independiente. La recuperación inicial de salud de RabbitMQ no cuenta como la regresión EVT-08.

## Pilotos MDD y conclusión

- **M-01:** control de transición inválida, empaque, despacho, aislamiento de reparto y entrega persistida. [USR-07 a USR-09](#matriz-de-resultados-por-perfil)
- **M-03:** disponibilidad y punto de pedido inclusivo, reabastecimiento, rechazo de insuficiencia y reservas comprometidas verificadas. [Reservas](../evidencias/simulacion-usuarios/f10-reservations.json)
- **M-05:** venta física en un contexto y observación de stock.updated y del saldo en otro. Variante de suscripción CUSTOMER rechazada. [USR-05, USR-10 y USR-11](#matriz-de-resultados-por-perfil)

Los modelos, artefactos generados, adaptadores y el código de producto coinciden con V1. `npm run mdd:check` aprobó. Se conservaron 13 capturas y reportes sanitizados, con cero vídeos, trazas crudas o estados de sesión. No se repitieron las 475 pruebas ni el gate. RNF-09, RNF-10 y la concurrencia del tablero conservan sus pendientes. Esta campaña aporta evidencia funcional para una eventual Fase 11 y termina sin iniciar refactorizaciones ni cambiar el dictamen técnico de V1. [Reproducción y conservación del entorno](../evidencias/simulacion-usuarios/README.md)
