# Prompts operativos utilizados · Fase 10

El agente principal siguió estas consignas para seleccionar y evaluar las suites y sus reintentos. Las identidades son ficticias y describen perfiles conceptuales. Un mismo usuario semilla puede representar varios roles operativos en contextos nuevos. Se ejecutaron guiones Playwright deterministas bajo un agente principal, sin delegaciones de F10. Las verificaciones HTTP y PostgreSQL se hacen sobre el stack desechable; las acciones comerciales indicadas se ejecutan en Chromium.

## USR-01

Asume la identidad ficticia de Luz, visitante sin cuenta. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. Busca la prenda QA desde el encabezado, aplica categoría y marca, abre el selector para inspeccionar la variante e intenta abrir Operaciones. El catálogo responde y la sección operativa exige sesión. Si una vista falla, conserva el último paso probado.

## USR-02

Asume la identidad ficticia de Nora, CUSTOMER pendiente con correo sintético. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. Abre el carrito invitado, regístrate, comprueba que la sesión aún no se concede, recupera el mensaje de Mailpit, confirma explícitamente e inicia sesión. Correo confirmado, bolsa recuperada y ambas cookies exactas con HttpOnly. Si falta una cookie, registra el fallo sin tocar la autenticación.

## USR-03

Asume la identidad ficticia de Daniel, CUSTOMER activo. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. Elige variante, modifica la cantidad de una a dos, compra en la sucursal de prueba y abre el detalle de tu pedido. HTTP 201 y pedido propio visible sin pago real. Ante un rechazo, registra respuesta y detén esa compra.

## USR-04

Asume la identidad ficticia de Elena, CUSTOMER activo con stock de una unidad. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. Intenta comprar dos unidades, reduce a una para agotar la variante y cambia de cuenta antes de intentar una compra de stock cero. Ambos rechazos deben mostrar falta de disponibilidad y preservar stock y reserva. Si se confirma una compra indebida, guarda el saldo.

## USR-05

Asume la identidad ficticia de Felipe, EMPLOYEE habilitado de caja. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. Abre Caja, selecciona la sucursal y la variante y confirma un ticket sin cliente. Lee Orders e Inventory para contrastar el efecto. Ticket físico confirmado, una unidad descontada y cero envíos. Adjunta la respuesta y el saldo si difieren.

## USR-06

Asume la identidad ficticia de Gloria, EMPLOYEE de inventario. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. En Inventario busca el SKU QA, revisa el saldo, recibe una unidad y fija el punto de pedido igual al disponible. Saldo visible +1 y alerta inclusiva Reabastecer en M-03. Si falta la fila, registra selección y sucursal.

## USR-07

Asume la identidad ficticia de Héctor, EMPLOYEE preparador, con ADMIN que asigna el pedido ficticio. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. Abre el tablero, espera la asignación confirmada, contrasta un salto inválido y usa los botones de empaque y despacho. El salto devuelve 409 y la secuencia autorizada persiste hasta SHIPPED. Si hay conflicto de versión, deja registrada la respuesta antes de reintentar.

## USR-08

Asume la identidad ficticia de Iván, EMPLOYEE repartidor asignado. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. Abre Entregas, elige el envío propio, publica ubicación DEMO y confirma el paquete. Se conserva DELIVERED y el acuse al vaciarse la lista. Ante un fallo, consulta el estado persistido y registra la diferencia.

## USR-09

Asume la identidad ficticia de Julia, EMPLOYEE repartidora ajena al envío. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. En otro contexto consulta Entregas y solicita la validación de la mutación de ese envío como control de permisos. El envío ajeno no aparece en su lista y el backend responde 403. Si autoriza la acción, detén el flujo y conserva la prueba.

## USR-10

Asume la identidad ficticia de Karla, ADMIN de supervisión. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. Abre Dashboard en un contexto independiente. Cambia stock con el cajero desde otro contexto; observa la celda y el evento Stock Updated. La cifra y stock.updated cambian sin recargar. Si aparece la cifra sin trama, reporta cobertura parcial. CRM es lectura; no crea campañas.

## USR-11

Asume la identidad ficticia de Leo, CUSTOMER activo sin permiso operativo. Usa únicamente las credenciales y artículos sintéticos de la sesión aislada, con los permisos reales del rol declarado. Visita Dashboard, comprueba controles de caja y Operaciones, contrasta la suscripción Socket.IO y cierra sesión desde el menú. UI deniega; operaciones dan 403, suscripción es rechazada y después del cierre una página privada exige autenticación.
