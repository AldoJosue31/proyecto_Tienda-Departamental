# Catálogo formal de casos · Fase 09

Cada estado se refiere a la ejecución F09 y a la frontera descrita. Los informes de V0–V1 conservan su condición histórica. APROBADO y FALLIDO requieren observación directa del oráculo. BLOQUEADO identifica un prerrequisito incumplido. NO EJECUTADO indica un caso pendiente de campaña. NO APLICABLE se reserva para casos excluidos por configuración y no se utilizó.

**Balance formal** 53 casos, 35 aprobados, 2 fallidos, 9 bloqueados, 7 no ejecutados y 0 no aplicables. Se ejecutaron 37. Entre los aprobados hay 32 casos con pruebas reutilizadas y 3 regresiones nuevas. Los 2 fallos tienen reproductores independientes. El inventario de instancias automatizadas tiene su propio denominador. [Inventario y ejecuciones](../evidencias/f09/README.md)

**Oráculos** UC, SEQ, ACT, ER y DEP remiten al [índice UML](../../../models/uml/README.md). PP-T, INV y EVT mantienen los identificadores canónicos de los pilotos. Las prioridades P0–P2 están en el [plan](PLAN_PRUEBAS.md#9-priorización).

## Catálogo

### CT-F09-CAT-01

**Objetivo** Listar y filtrar catálogo.

**Requisitos** RF-01, RNF-06. **Modelo** UC-01. **Técnica** Caja negra · particiones. **Prioridad** P1. **Perfil** Visitante.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Catálogo sintético con facetas y una segunda página simulada. |
| Datos | Consulta, categoría, marca y búsqueda sin coincidencias. |
| Pasos | Ejercer búsqueda de servicio y comprobar los contratos web de facetas y estado vacío. |
| Esperado | La búsqueda devuelve datos normalizados; facetas provienen de Catalog y UI conserva estado vacío. |
| Obtenido | Se verificaron consulta, normalización, facetas y estado vacío a nivel de servicio/contrato. El filtrado público completo se conserva en el gate anterior. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/catalog-service/test) · [catalog](../evidencias/f09/logs/catalog.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-CAT-02

**Objetivo** Aplicar rol y unicidad de SKU en administración.

**Requisitos** RF-05, RNF-01. **Modelo** UC-04. **Técnica** Tabla de decisión. **Prioridad** P0. **Perfil** ADMIN / EMPLOYEE.

| Campo | Especificación |
| --- | --- |
| Precondiciones | SKU existente y roles activos. |
| Datos | SKU nuevo y repetido; sesión operativa sin ADMIN. |
| Pasos | Invocar guardia con ambos roles y mapear conflicto de SKU por servicio. |
| Esperado | Solo ADMIN pasa el guard; el duplicado devuelve conflicto. |
| Obtenido | Guardias, invalidación de caché y conflicto de SKU pasaron. La unicidad de slug queda en respaldo de migración/contrato. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/catalog-service/test) · [catalog](../evidencias/f09/logs/catalog.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

## Identidad y acceso

### CT-F09-AUT-01

**Objetivo** Autenticar y revocar según estado.

**Requisitos** RF-02, RNF-01, RNF-02. **Modelo** UC-02. **Técnica** Tabla de decisión. **Prioridad** P0. **Perfil** CUSTOMER / EMPLOYEE.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Identidades activas, pendientes y deshabilitadas separadas. |
| Datos | Credencial válida de activa; token de renovación de sesión revocada; estado no activo. |
| Pasos | Iniciar sesión; renovar; cerrar; repetir renovación y contrastar estados. |
| Esperado | Solo identidad activa y credencial válida adquieren sesión; se rota/revoca conforme al contrato. |
| Obtenido | Servicios y contrato estático de renovación/revocación comprobados. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/auth-service/test) · [auth](../evidencias/f09/logs/auth.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contrato de cuentas](../../cuentas-contrato.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-AUT-02

**Objetivo** Validar alta pública exclusiva de cliente.

**Requisitos** RF-03, RNF-02. **Modelo** UC-02. **Técnica** Particiones. **Prioridad** P0. **Perfil** Visitante.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Correo sintético nuevo; captura de entrega simulada. |
| Datos | Entrada pública válida, rol ADMIN y contraseña UTF-8 que excede el límite de bytes. |
| Pasos | Ejercer registro y validadores de rol, identidad y contraseña en servicio. |
| Esperado | Alta pública CUSTOMER pendiente con desafío; validadores rechazan escalamiento y contraseña fuera de contrato. |
| Obtenido | Alta/duplicado, escalamiento y frontera de contraseña en servicio. Correo inválido y trayecto de formulario en respaldo Playwright histórico. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/auth-service/test) · [auth](../evidencias/f09/logs/auth.log) |
| Oráculo | [Contrato de cuentas](../../cuentas-contrato.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-AUT-03

**Objetivo** Confirmar correo y controlar reenvío.

**Requisitos** RF-03, RNF-02. **Modelo** UC-02. **Técnica** Transición · límites. **Prioridad** P0. **Perfil** CUSTOMER pendiente.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Desafíos independientes y reloj controlado. |
| Datos | Desafío vigente, vencido o consumido; estado pendiente y cambio de navegador. |
| Pasos | Confirmar con cada desafío y observar si se modifica la cuenta y se consume el desafío. |
| Esperado | Solo un desafío vigente confirma; vencido/usado no activa. |
| Obtenido | Confirmación y guardias locales. GET, reenvío y enfriamiento en histórico de Playwright e integración de cuentas. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/auth-service/test) · [auth](../evidencias/f09/logs/auth.log) · [Web y MDD](../evidencias/f09/logs/web.log) · [Expediente relacionado](../evidencias/v1/cierre-08c/reanudacion/gate-retry-verification-accounts-browser.json) |
| Oráculo | [Contrato de cuentas](../../cuentas-contrato.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-AUT-04

**Objetivo** Invitar, consultar y habilitar empleados.

**Requisitos** RF-04, RNF-01, RNF-03. **Modelo** UC-02. **Técnica** Tabla de decisión. **Prioridad** P0. **Perfil** ADMIN / EMPLOYEE.

| Campo | Especificación |
| --- | --- |
| Precondiciones | ADMIN activo, empleado invitado y clave sintética estable. |
| Datos | Invitación con la misma clave, estado deshabilitado y versión antigua. |
| Pasos | Invitar dos veces; deshabilitar; contrastar versión, sesiones e invitaciones. |
| Esperado | Retry consistente; deshabilitación revoca identidad y sesiones conforme al contrato. |
| Obtenido | Invitación/reintento y deshabilitación locales. Listado y habilitación se reproducen en navegador bajo el gate histórico. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/auth-service/test) · [auth](../evidencias/f09/logs/auth.log) · [Web y MDD](../evidencias/f09/logs/web.log) · [Expediente relacionado](../evidencias/v1/cierre-08c/reanudacion/gate-retry-verification-accounts-browser.json) |
| Oráculo | [Contrato de cuentas](../../cuentas-contrato.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-AUT-05

**Objetivo** Rechazar credenciales incorrectas.

**Requisitos** RF-02, RNF-01, RNF-02. **Modelo** UC-02. **Técnica** Caja negra · particiones. **Prioridad** P0. **Perfil** Visitante.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Identidad activa sintética y otra inexistente. |
| Datos | Contraseña incorrecta, correo inexistente y contraseña correcta como control. |
| Pasos | Solicitar login con cada variante; verificar 401, ausencia de sesión y control positivo. |
| Esperado | Solo el control positivo crea sesión. Ambos rechazos conservan el contrato público. |
| Obtenido | El gate histórico cubre contraseña anterior tras confirmación cruzada; queda sin verificar el oráculo compuesto con cuenta inexistente y cero escrituras. |
| Estado | **NO EJECUTADO** |
| Automatización y evidencia | Diseño o refuerzo pendiente. [Pruebas relacionadas](../../../services/auth-service/test) · [Expediente relacionado](../evidencias/v1/cierre-08c/reanudacion/gate-retry-official.json) |
| Oráculo | [Contrato de cuentas](../../cuentas-contrato.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-AUT-06

**Objetivo** Exigir presencia y HttpOnly de ambas cookies.

**Requisitos** RF-02, RNF-02. **Modelo** UC-02. **Técnica** Caja negra. **Prioridad** P0. **Perfil** CUSTOMER.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Login exitoso en Chromium contra stack compatible. |
| Datos | Acceso y renovación con una sesión sintética. |
| Pasos | Tras login, localizar por nombre exacto ambas cookies y exigir HttpOnly en cada una. |
| Esperado | departamental_access y departamental_refresh presentes y HttpOnly. |
| Obtenido | Stack validado indisponible sin reconstrucción. Se reprodujo el falso positivo del oráculo existente por separado. |
| Estado | **BLOQUEADO** |
| Automatización y evidencia | Diseño o refuerzo pendiente. [Pruebas relacionadas](../../../e2e/accounts/onboarding.spec.ts) · [Expediente relacionado](../evidencias/f09/agente-tester.md#f09-qa-a01) |
| Oráculo | [Contrato de cuentas](../../cuentas-contrato.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | [F09-QA-A01](REGISTRO_DEFECTOS.md#f09-qa-a01) |

### CT-F09-AUT-07

**Objetivo** Rechazar falso positivo del evaluador de cookies.

**Requisitos** RF-02, RNF-02. **Modelo** UC-02. **Técnica** Caja blanca · chequeo de oráculo. **Prioridad** P1. **Perfil** QA.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Aserción vigente de onboarding, sin navegador. |
| Datos | Arreglos vacío, solo cookie de acceso HttpOnly y refresh no HttpOnly. |
| Pasos | Evaluar la expresión existente con los tres arreglos. |
| Esperado | Las tres entradas deben fallar la comprobación de las dos cookies. |
| Obtenido | Vacío y solo acceso devolvieron true. La variante no HttpOnly devolvió false. |
| Estado | **FALLIDO** |
| Automatización y evidencia | Reproductor de diagnóstico. [Pruebas relacionadas](../../../services/auth-service/test) · [Comando y salida del tester](../evidencias/f09/agente-tester.md#f09-qa-a01) |
| Oráculo | [Contrato de cuentas](../../cuentas-contrato.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | [F09-QA-A01](REGISTRO_DEFECTOS.md#f09-qa-a01) |

## Bolsa, pedidos y caja

### CT-F09-BOL-01

**Objetivo** Ajustar cantidades y conservar ediciones posteriores.

**Requisitos** RF-06. **Modelo** UC-02 SEQ-01. **Técnica** Particiones. **Prioridad** P1. **Perfil** Visitante / CUSTOMER.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Bolsa con variante de cantidad 2. |
| Datos | Incremento, decrementos hasta 0 y confirmación parcial; cantidad persistida inválida. |
| Pasos | Aplicar cambios; normalizar estado almacenado; descontar solo lo confirmado. |
| Esperado | Sin cantidades negativas; se elimina en cero y se conservan ediciones posteriores. |
| Obtenido | Normalización, ajustes y consumo de cantidad confirmada en funciones de bolsa. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../tests/customer-cart.test.ts) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-BOL-02

**Objetivo** Fusionar invitada una vez y aislar clientes.

**Requisitos** RF-06, RF-02. **Modelo** UC-02 SEQ-01. **Técnica** Caja negra · transición. **Prioridad** P1. **Perfil** Visitante / dos CUSTOMER.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Navegador limpio y dos cuentas independientes. |
| Datos | Una variante invitada y dos bolsas propias. |
| Pasos | Añadir como invitado; iniciar sesión y recargar; cambiar de identidad y regresar. |
| Esperado | Fusión única y bolsa propia por cuenta, sin transferencia entre usuarios. |
| Obtenido | Gate histórico ejercitó fusión y cambio de cuenta. |
| Estado | **NO EJECUTADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../e2e/phases-seven/flows.spec.ts) · [Expediente relacionado](../evidencias/v1/cierre-08c/reanudacion/gate-retry-verification-phases-seven-browser.json) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-PED-01

**Objetivo** Comprar con cotización vigente e idempotencia.

**Requisitos** RF-07, RF-12, RNF-03. **Modelo** UC-02 SEQ-01. **Técnica** Tabla de decisión. **Prioridad** P0. **Perfil** CUSTOMER.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Variantes activas; sucursal con stock; precio/cotización válidos. |
| Datos | Cantidad 1, precio vigente; repetir clave; variar precio visual como control. |
| Pasos | Confirmar compra; repetir solicitud; contrastar cotización y snapshot. |
| Esperado | Compra vigente consistente; retry preserva una orden y precio; cambio de precio se rechaza sin duplicar cobro. |
| Obtenido | Casos locales de precio, idempotencia y reserva; flujo completo previo en gate. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/orders-service/test) · [orders](../evidencias/f09/logs/orders.log) · [pricing](../evidencias/f09/logs/pricing.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-PED-02

**Objetivo** Impedir compra sin disponibilidad.

**Requisitos** RF-07, RF-10, RNF-03. **Modelo** SEQ-01 SEQ-03 M-03. **Técnica** Tabla de decisión · riesgo. **Prioridad** P0. **Perfil** CUSTOMER.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Variante sin disponible o cantidad superior al saldo. |
| Datos | Stock 0, solicitud 1; repetir con saldo 1 como control. |
| Pasos | Cotizar y enviar compra; comparar respuesta y ausencia de confirmación de venta en falta de stock. |
| Esperado | Se rechaza la insuficiencia sin confirmar la compra ni hacer negativo el stock. |
| Obtenido | La reserva insuficiente se cubre a nivel de Inventory. Falta el recorrido independiente desde compra hasta rechazo para F10. |
| Estado | **NO EJECUTADO** |
| Automatización y evidencia | Diseño o refuerzo pendiente. [Pruebas relacionadas](../../../services/orders-service/test) · [Expediente relacionado](../evidencias/v1/cierre-08c/reanudacion/gate-retry-verification-phases-seven-browser.json) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-PED-05

**Objetivo** Persistir el rechazo de compra por OUT_OF_STOCK.

**Requisitos** RF-07, RF-10, RNF-03. **Modelo** SEQ-01 SEQ-03. **Técnica** Caja blanca · particiones. **Prioridad** P0. **Perfil** CUSTOMER / sistema Orders.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Orders con doble de Inventory y un pedido válido. |
| Datos | Inventory informa OUT_OF_STOCK al reservar. |
| Pasos | Ejecutar creación y observar operación de persistencia de fallo. |
| Esperado | Checkout rechazado, sin confirmar la orden; causa de inventario registrada. |
| Obtenido | Orders persistió el rechazo ante OUT_OF_STOCK en la prueba de servicio. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/orders-service/test) · [orders](../evidencias/f09/logs/orders.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-PED-03

**Objetivo** Aislar pedidos y conservar snapshots.

**Requisitos** RF-09, RNF-01. **Modelo** UC-02 ER-05. **Técnica** Caja negra · particiones. **Prioridad** P0. **Perfil** Dos CUSTOMER.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Pedido sintético del cliente A. |
| Datos | Identidad del dueño y de B, mismo ID de pedido. |
| Pasos | Consultar resumen y detalle como dueño y como B. |
| Esperado | A ve snapshots propios; la lectura ajena no expone pedido ni datos de reparto. |
| Obtenido | Aislamiento y snapshots por contrato/servicio; UI instrumentada en evidencia anterior. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/orders-service/test) · [orders](../evidencias/f09/logs/orders.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-PED-04

**Objetivo** Cancelar solo si elegible.

**Requisitos** RF-09, RF-10, RF-14, RNF-03. **Modelo** UC-03 ACT-01 M-01 M-03. **Técnica** Tabla de decisión · estados. **Prioridad** P0. **Perfil** CUSTOMER propietario.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Orden elegible y orden con envío despachado, IDs independientes. |
| Datos | Cancelar orden propia elegible, repetir y cancelar despachada. |
| Pasos | Comparar estado de orden, estado de envío, outbox y saldo según caso. |
| Esperado | Una cancelación elegible y un efecto lógico; despacho impide cancelación. |
| Obtenido | Guardias y cancelación a nivel local. Efectos reales completos en F08-C. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/orders-service/test) · [orders](../evidencias/f09/logs/orders.log) · [logistics](../evidencias/f09/logs/logistics.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-VEN-01

**Objetivo** Registrar ticket físico con cliente opcional.

**Requisitos** RF-08, RF-10, RF-14. **Modelo** SEQ-02. **Técnica** Caja negra · particiones. **Prioridad** P0. **Perfil** EMPLOYEE.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Sucursal y variante compartidas con catálogo; cuenta operativa habilitada. |
| Datos | Cantidad 1, con y sin cliente, precios vigentes. |
| Pasos | Registrar ticket; consultar orden, existencia y envíos. |
| Esperado | Orden PHYSICAL, stock descontado, cliente opcional y sin envío automático. |
| Obtenido | El gate de V1 aprobó ticket real; pruebas locales cubren contrato y flujo de servicio. |
| Estado | **NO EJECUTADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../e2e/phases-seven/flows.spec.ts) · [Expediente relacionado](../evidencias/v1/cierre-08c/reanudacion/gate-retry-verification-phases-seven-browser.json) |
| Oráculo | [Contrato de venta física](../../physical-sales-contract.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-VEN-02

**Objetivo** Denegar caja al cliente sin rol.

**Requisitos** RF-08, RNF-01. **Modelo** SEQ-02. **Técnica** Tabla de decisión. **Prioridad** P0. **Perfil** CUSTOMER.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Identidad CUSTOMER activa y ticket sintético válido. |
| Datos | Mismo ticket con CUSTOMER y EMPLOYEE. |
| Pasos | Invocar punto de venta con ambos perfiles; comprobar ausencia de efectos para CUSTOMER. |
| Esperado | Se deniega al cliente; operación habilitada conserva el flujo de caja. |
| Obtenido | Validación de roles y contrato local; contraste por HTTP queda como evidencia de integración previa. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/orders-service/test) · [orders](../evidencias/f09/logs/orders.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contrato de venta física](../../physical-sales-contract.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-VEN-03

**Objetivo** Conservar el personal en auditoría aunque se elija cliente.

**Requisitos** RF-08, RNF-05. **Modelo** SEQ-02 ER-05. **Técnica** Caja blanca. **Prioridad** P1. **Perfil** EMPLOYEE.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Caja con transacción simulada y cliente opcional identificado. |
| Datos | Venta física con cliente seleccionado y actor de caja diferente. |
| Pasos | Crear orden y comprobar campos de actor y comprador. |
| Esperado | El comprador opcional queda asociado y la identidad auditada sigue siendo la del cajero. |
| Obtenido | Sucursal, comprador y actor se verifican con los datos capturados por el doble local. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/orders-service/test) · [orders](../evidencias/f09/logs/orders.log) |
| Oráculo | [Contrato de venta física](../../physical-sales-contract.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

## Inventory

### CT-F09-INV-01

**Objetivo** Verificar stock bajo, agotado, igualdad y nulo.

**Requisitos** RF-10. **Modelo** M-03 ER-03. **Técnica** Valores límite · modelos. **Prioridad** P0. **Perfil** EMPLOYEE / ADMIN.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Variante por sucursal, existencias y reservas deterministas. |
| Datos | Disponible 5 con umbral 4, 5, 6 y nulo. Caso agotado con disponible y umbral 0. |
| Pasos | Derivar disponible y evaluar alerta en las reglas generadas. Comparar con el expediente de listado y evento en integración. |
| Esperado | Disponible = onHand − reserved; bajo si umbral presente y disponible ≤ umbral; nulo no alerta. |
| Obtenido | Reglas derivadas y casos locales; paridad SQL y eventos del expediente F06. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/inventory-service/test) · [Web y MDD](../evidencias/f09/logs/web.log) · [inventory](../evidencias/f09/logs/inventory.log) · [Expediente relacionado](../evidencias/f06/resultado.json) |
| Oráculo | [PIM M-03](../../../models/pim/M-03.json) · [Matriz SQL](../PILOTO_M03_INVENTORY.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-INV-02

**Objetivo** Validar entradas de movimiento y reserva.

**Requisitos** RF-10, RNF-03. **Modelo** M-03 INV-02. **Técnica** Valores límite · particiones. **Prioridad** P0. **Perfil** EMPLOYEE / sistema Orders.

| Campo | Especificación |
| --- | --- |
| Precondiciones | DTO y stock controlado; suficiente para validar 1 000 000 en el límite del DTO. |
| Datos | 0, 1, 1 000 000, 1 000 001 y 1.5. |
| Pasos | Comprobar límites emitidos y rechazo de PIM fraccionario en F09. Comparar la aceptación de valores del DTO con F06. |
| Esperado | Solo enteros en [1, 1 000 000] pasan el contrato; stock insuficiente se rechaza por regla independiente. |
| Obtenido | MDD ejecutado para constantes y PIM inválido. La validación HTTP para las entradas del DTO queda en F06. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/inventory-service/test) · [Web y MDD](../evidencias/f09/logs/web.log) · [inventory](../evidencias/f09/logs/inventory.log) · [Expediente relacionado](../evidencias/f06/README.md) |
| Oráculo | [PIM M-03](../../../models/pim/M-03.json) · [Matriz SQL](../PILOTO_M03_INVENTORY.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-INV-03

**Objetivo** Reservar una sola vez la última unidad.

**Requisitos** RF-10, RNF-03. **Modelo** M-03 SEQ-03 INV-06. **Técnica** Concurrencia · riesgo. **Prioridad** P0. **Perfil** Sistema Orders.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Disponible 1, misma variante/sucursal, claves A/B. |
| Datos | Dos reservas de una unidad simultáneas, más retry de A en variante independiente. |
| Pasos | Coordinar ambos llamados; leer resultado y registros; repetir misma clave. |
| Esperado | Una reserva gana y la otra falla; retry de la misma clave conserva reserva y saldo. |
| Obtenido | Intercalación local con dobles; PostgreSQL y concurrencia reales en F06/F08. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/inventory-service/test) · [inventory](../evidencias/f09/logs/inventory.log) · [Expediente relacionado](../evidencias/f06/resultado.json) |
| Oráculo | [PIM M-03](../../../models/pim/M-03.json) · [Matriz SQL](../PILOTO_M03_INVENTORY.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-INV-04

**Objetivo** Liberar reserva vencida y conservar saldo.

**Requisitos** RF-10, RNF-03, RNF-05. **Modelo** M-03 INV-07. **Técnica** Estados · caja blanca. **Prioridad** P0. **Perfil** Sistema Orders.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Reserva anterior al tiempo de corte y saldo conocido. |
| Datos | Commit tras expiración. |
| Pasos | Intentar confirmar reserva vencida; observar liberación y respuesta. |
| Esperado | Se persiste liberación antes de informar conflicto; stock vuelve a estar disponible. |
| Obtenido | Orden y persistencia simulada comprobados en servicio; evidencia SQL previa. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/inventory-service/test) · [inventory](../evidencias/f09/logs/inventory.log) · [Expediente relacionado](../evidencias/f06/resultado.json) |
| Oráculo | [PIM M-03](../../../models/pim/M-03.json) · [Matriz SQL](../PILOTO_M03_INVENTORY.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

## Pick & Pack

### CT-F09-PP-01

**Objetivo** Empacar, despachar y entregar.

**Requisitos** RF-14, RNF-05. **Modelo** M-01 ACT-01 PP-T01–03. **Técnica** Estados · modelos. **Prioridad** P0. **Perfil** ADMIN / EMPLOYEE asignado.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Envío PENDING con dirección y asignación coherentes. |
| Datos | Versión vigente en cada comando. |
| Pasos | Empacar; despachar; entregar; comprobar estado, versión, historial y outbox. |
| Esperado | PENDING → PACKING → SHIPPED → DELIVERED con incrementos y un efecto por éxito. |
| Obtenido | Modelo y servicio aprobados. Navegador y persistencia cotejados históricamente. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/logistics-service/test) · [logistics](../evidencias/f09/logs/logistics.log) · [Web y MDD](../evidencias/f09/logs/web.log) · [Expediente relacionado](../evidencias/f05/resultado.json) |
| Oráculo | [PIM M-01](../../../models/pim/M-01.json) · [Piloto](../PILOTO_M01_PICK_PACK.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-PP-02

**Objetivo** Rechazar guardias, permisos y saltos prohibidos.

**Requisitos** RF-14, RNF-01. **Modelo** M-01 PP-T01–06. **Técnica** Tabla de decisión. **Prioridad** P0. **Perfil** CUSTOMER / EMPLOYEE no asignado / ADMIN.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Envío existente con combinaciones de versión, estado y guardias. |
| Datos | PENDING → SHIPPED con datos completos; despacho sin datos; actor inválido; intento sobre DELIVERED. |
| Pasos | Aplicar filas de la tabla del plan y observar errores y efectos. |
| Esperado | 403 para actor no autorizado; 409 para transición incompatible; 422 para datos de despacho faltantes; sin cambios. |
| Obtenido | Ramas, precedencia y ausencia de efectos comprobadas localmente. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/logistics-service/test) · [logistics](../evidencias/f09/logs/logistics.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [PIM M-01](../../../models/pim/M-01.json) · [Piloto](../PILOTO_M01_PICK_PACK.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-PP-03

**Objetivo** Conservar 409 legítimo por versión obsoleta.

**Requisitos** RF-14, RNF-01, RNF-03. **Modelo** M-01, guardia de versión y PP-T05. **Técnica** Tabla de decisión · concurrencia. **Prioridad** P0. **Perfil** ADMIN.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Asignación recién guardada, versión antigua v1 y nueva v2. |
| Datos | Comando PACKING con v1 y, luego, v2 en el control; dos comandos con la misma versión. |
| Pasos | Enviar v1; contrastar sin cambios; usar v2; comparar carrera de comandos. |
| Esperado | 409 SHIPMENT_VERSION_CONFLICT para v1; versión vigente permite avanzar y dos comandos no duplican efectos. |
| Obtenido | Control optimista y ramas comprobadas; no cubre el intervalo interactivo del tablero. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/logistics-service/test) · [logistics](../evidencias/f09/logs/logistics.log) · [Web y MDD](../evidencias/f09/logs/web.log) · [Expediente relacionado](../evidencias/f05/DIAGNOSTICO_HTTP_409.md) |
| Oráculo | [PIM M-01](../../../models/pim/M-01.json) · [Piloto](../PILOTO_M01_PICK_PACK.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | [HIST-PP-409](REGISTRO_DEFECTOS.md#hist-pp-409) |

### CT-F09-PP-04

**Objetivo** Bloquear operaciones en cancelado.

**Requisitos** RF-09, RF-14. **Modelo** M-01 PP-T04. **Técnica** Estados · terminales. **Prioridad** P0. **Perfil** ADMIN / sistema Orders.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Envío previo a despacho. |
| Datos | Evento de cancelación elegible, intento posterior PACKING. |
| Pasos | Cancelar; releer; intentar transición y comparar historial/outbox. |
| Esperado | CANCELLED permanece terminal; transición rechazada con 409. |
| Obtenido | Terminal y cancelación comprobados en servicios; respaldo F08-C con broker y BD. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/logistics-service/test) · [logistics](../evidencias/f09/logs/logistics.log) · [orders](../evidencias/f09/logs/orders.log) |
| Oráculo | [PIM M-01](../../../models/pim/M-01.json) · [Piloto](../PILOTO_M01_PICK_PACK.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-PP-05

**Objetivo** Restringir asignación y acciones de reparto.

**Requisitos** RF-14, RF-15, RNF-01. **Modelo** M-01 PP-T03/05/06, SEQ-05. **Técnica** Tabla de decisión. **Prioridad** P0. **Perfil** EMPLOYEE asignado/no asignado / ADMIN.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Dos empleados habilitados y un envío, sin datos reales. |
| Datos | Intentar autoasignación sobre envío ajeno; publicar ubicación; entregar con actor incorrecto. |
| Pasos | Invocar asignación, ubicación y transición con cada actor; comparar transacción/outbox. |
| Esperado | Actores no autorizados no alteran el envío ni publican; el actor autorizado sigue las reglas de asignación, ubicación y entrega. |
| Obtenido | Guardias de identidad, asignación y actor ejecutadas. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/logistics-service/test) · [logistics](../evidencias/f09/logs/logistics.log) |
| Oráculo | [PIM M-01](../../../models/pim/M-01.json) · [Piloto](../PILOTO_M01_PICK_PACK.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-PP-06

**Objetivo** Medir ventana de concurrencia del tablero.

**Requisitos** RF-14, RNF-01. **Modelo** M-01 ACT-01. **Técnica** Caja negra · concurrencia. **Prioridad** P1. **Perfil** ADMIN.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Playwright contra stack compatible con respuesta de asignación controlada. |
| Datos | Pulsar empaque antes de terminar asignación. |
| Pasos | Diferir respuesta de asignación; intentar iniciar empaque; observar versión y respuesta. |
| Esperado | La asignación todavía pendiente no debe perjudicar el flujo operativo; el dominio debe rechazar la versión obsoleta. |
| Obtenido | Sin stack compatible; ventana preexistente observada en F05 y abierta. PP-03 comprueba la contención del dominio. |
| Estado | **BLOQUEADO** |
| Automatización y evidencia | Diseño o refuerzo pendiente. [Pruebas relacionadas](../../../services/logistics-service/test) · [Expediente relacionado](../evidencias/f05/DIAGNOSTICO_HTTP_409.md#clasificación-y-puerta-de-integración) |
| Oráculo | [PIM M-01](../../../models/pim/M-01.json) · [Piloto](../PILOTO_M01_PICK_PACK.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | [HIST-PP-UI](REGISTRO_DEFECTOS.md#hist-pp-ui) |

### CT-F09-PP-07

**Objetivo** Mostrar acuse al completar última entrega.

**Requisitos** RF-14, RNF-07. **Modelo** M-01 ACT-01. **Técnica** Caja negra · regresión. **Prioridad** P1. **Perfil** Repartidor asignado.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Único envío activo en la lista. |
| Datos | Confirmación HTTP 200 de última entrega. |
| Pasos | Entregar; esperar respuesta y lista vacía; comprobar aviso. |
| Esperado | El acuse permanece visible tras salir de la lista activa. |
| Obtenido | Se conserva la prueba reforzada y el 7/7 previo de F08-B. |
| Estado | **BLOQUEADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../e2e/principal/flows.spec.ts) · [Expediente relacionado](../evidencias/v1/cierre-08b/README.md) |
| Oráculo | [PIM M-01](../../../models/pim/M-01.json) · [Piloto](../PILOTO_M01_PICK_PACK.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | [HIST-ENTREGA](REGISTRO_DEFECTOS.md#hist-entrega) |

## Mensajería y Realtime

### CT-F09-EVT-01

**Objetivo** Cotejar publicación, enrutamiento y enlace del consumidor.

**Requisitos** RF-13, RNF-04. **Modelo** M-05 EVT-P01/B01–03. **Técnica** Contrato · modelos. **Prioridad** P0. **Perfil** Inventory / Realtime.

| Campo | Especificación |
| --- | --- |
| Precondiciones | PIM/PSM canónicos y contrato publicado. |
| Datos | inventory.stock.changed.v1; exchange departamental.events; cola realtime.inventory-stock.v1. |
| Pasos | Validar artefactos y correspondencia entre productores y binding; contrastar broker histórico. |
| Esperado | Tipo y clave coinciden, suscripción a cola durable y DLQ según modelo. |
| Obtenido | Contratos y generación comprobados localmente; las declaraciones reales se conservan en F07. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../tests/phase-six-eventing.test.ts) · [Contrato de eventos](../evidencias/f09/logs/contracts.log) · [Web y MDD](../evidencias/f09/logs/web.log) · [Expediente relacionado](../evidencias/f07/comparacion.json) |
| Oráculo | [PIM M-05](../../../models/pim/M-05.json) · [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-EVT-02

**Objetivo** Suprimir duplicados y revisiones obsoletas.

**Requisitos** RF-13, RNF-04. **Modelo** M-05 EVT-C01/02. **Técnica** Estados · caja blanca. **Prioridad** P0. **Perfil** Realtime.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Consumidor controlado y variante/sucursal sintética. |
| Datos | Eventos de revisión 5, 5 duplicado, 4, legado sin revisión y 6. |
| Pasos | Entregar en ese orden; comprobar ACK y broadcasts. |
| Esperado | Solo se presentan las revisiones 5 y 6; duplicados, obsoletos y legado se reconocen sin broadcast. |
| Obtenido | Cinco ACK y dos broadcasts esperados en prueba directa. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/realtime-service/test) · [realtime](../evidencias/f09/logs/realtime.log) |
| Oráculo | [PIM M-05](../../../models/pim/M-05.json) · [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-EVT-03

**Objetivo** Enviar evento incompatible a DLQ.

**Requisitos** RF-13, RNF-04, RNF-05. **Modelo** M-05 EVT-B03/C01. **Técnica** Particiones · caja negra. **Prioridad** P0. **Perfil** Publicador sintético.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Broker aislado y DLQ declarada. |
| Datos | Cuerpo incompatible y control válido, sin credenciales reales. |
| Pasos | Publicar los dos mensajes; observar DLQ y socket/ACK del control. |
| Esperado | Mensaje incompatible rechazado, sin actualización; control entrega conforme contrato. |
| Obtenido | Topología real de F09 indisponible sin reconstrucción; los rechazos históricos constan en F07. |
| Estado | **BLOQUEADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/realtime-service/test) · [Expediente relacionado](../evidencias/f07/candidate.json) |
| Oráculo | [PIM M-05](../../../models/pim/M-05.json) · [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-EVT-04

**Objetivo** Revocar una suscripción cuando Auth invalida la identidad.

**Requisitos** RF-13, RNF-01. **Modelo** M-05 EVT-C03. **Técnica** Tabla de decisión. **Prioridad** P0. **Perfil** ADMIN / CUSTOMER / revocado.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Conexión Socket.IO sintética y Auth controlado. |
| Datos | Sesión activa y cambio posterior de estado o versión. |
| Pasos | Ejercer revalidación de conexión y callback de desconexión; repetir con Auth indisponible. |
| Esperado | Conexión revocada o imposible de verificar se cierra sin conservar el canal autorizado. |
| Obtenido | Revocación y revalidación ejecutadas con servicio local de loopback. La suscripción inicial de ADMIN y rechazo de CUSTOMER por socket real se observan en F07. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/realtime-service/test) · [realtime](../evidencias/f09/logs/realtime.log) · [Contrato de eventos](../evidencias/f09/logs/contracts.log) · [Expediente relacionado](../evidencias/f07/candidate.json) |
| Oráculo | [PIM M-05](../../../models/pim/M-05.json) · [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-EVT-09

**Objetivo** Contrastar suscripción ADMIN y CUSTOMER en la consola.

**Requisitos** RF-13, RNF-01. **Modelo** M-05 EVT-C03. **Técnica** Caja negra · decisión. **Prioridad** P0. **Perfil** ADMIN / CUSTOMER / visitante.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Stack aislado con socket y cuentas independientes. |
| Datos | Sesiones ADMIN y CUSTOMER, más conexión sin sesión. |
| Pasos | Abrir tres sockets y publicar un cambio a una variante conocida. |
| Esperado | Solo ADMIN recibe stock.updated. Los demás carecen del acceso operativo. |
| Obtenido | F07 observó la diferencia con clientes Socket.IO. Falta una corrida F09 con stack compatible. |
| Estado | **BLOQUEADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/realtime-service/test) · [Expediente relacionado](../evidencias/f07/candidate.json) |
| Oráculo | [PIM M-05](../../../models/pim/M-05.json) · [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-EVT-05

**Objetivo** Procesar entrega anterior a la resolución de consume.

**Requisitos** RF-09, RF-10, RNF-04. **Modelo** SEQ-03 M-03 INV-07. **Técnica** Caja blanca · carrera. **Prioridad** P0. **Perfil** Consumidor Inventory.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Doble AMQP y restitución diferida, evento ONLINE con una línea válida. |
| Datos | Entrega con tag 1 antes de resolver consume. |
| Pasos | Iniciar consumidor; entregar; retener la restitución; liberarla. |
| Esperado | Restitución invocada una vez; ningún ACK previo; ACK de esa entrega en el mismo canal al concluir. |
| Obtenido | Invocación y liquidación comprobadas con promesas manuales. |
| Estado | **APROBADO** |
| Automatización y evidencia | Nueva, Vitest de Inventory. [Pruebas relacionadas](../../../services/inventory-service/test/order-cancelled.consumer.spec.ts) · [Regresión de Inventory](../evidencias/f09/logs/inventory-regression.log) |
| Oráculo | [Contrato de cancelación](../../arquitectura.md) · [ACK y COMMIT en F08-C](../VALIDACION_V1.md#22-reanudación-y-cierre-de-fase-08-c) |
| Defecto | [HIST-AMQP](REGISTRO_DEFECTOS.md#hist-amqp) |

### CT-F09-EVT-06

**Objetivo** Esperar confirmación de retry antes del ACK.

**Requisitos** RF-10, RNF-04. **Modelo** SEQ-03 M-03 INV-07. **Técnica** Caja blanca · decisiones. **Prioridad** P0. **Perfil** Consumidor Inventory.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Restitución rechazada y broker simulado. |
| Datos | Evento con contador inicial 0; confirmación diferida. |
| Pasos | Procesar; observar retry persistente; resolver confirmación. |
| Esperado | Una publicación de retry con contador 1 e ID original; ACK tras confirmación. |
| Obtenido | Orden persistencia simulada/confirmación/ACK comprobado. |
| Estado | **APROBADO** |
| Automatización y evidencia | Nueva, Vitest de Inventory. [Pruebas relacionadas](../../../services/inventory-service/test/order-cancelled.consumer.spec.ts) · [Regresión de Inventory](../evidencias/f09/logs/inventory-regression.log) |
| Oráculo | [Contrato de cancelación](../../arquitectura.md) · [ACK y COMMIT en F08-C](../VALIDACION_V1.md#22-reanudación-y-cierre-de-fase-08-c) |
| Defecto | [HIST-AMQP](REGISTRO_DEFECTOS.md#hist-amqp) |

### CT-F09-EVT-07

**Objetivo** Reencolar la entrega si el retry no se confirma.

**Requisitos** RF-10, RNF-04. **Modelo** SEQ-03 M-03 INV-07. **Técnica** Caja blanca · fallos. **Prioridad** P0. **Perfil** Consumidor Inventory.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Restitución rechazada y fallo en waitForConfirms. |
| Datos | Evento con contador inicial 0. |
| Pasos | Procesar; rechazar confirmación; observar liquidación de la entrega. |
| Esperado | NACK con requeue=true y ningún ACK del original. |
| Obtenido | NACK del mensaje original observado sin ACK. |
| Estado | **APROBADO** |
| Automatización y evidencia | Nueva, Vitest de Inventory. [Pruebas relacionadas](../../../services/inventory-service/test/order-cancelled.consumer.spec.ts) · [Regresión de Inventory](../evidencias/f09/logs/inventory-regression.log) |
| Oráculo | [Contrato de cancelación](../../arquitectura.md) · [ACK y COMMIT en F08-C](../VALIDACION_V1.md#22-reanudación-y-cierre-de-fase-08-c) |
| Defecto | [HIST-AMQP](REGISTRO_DEFECTOS.md#hist-amqp) |

### CT-F09-EVT-08

**Objetivo** Recuperar RabbitMQ y restituir exactamente una vez.

**Requisitos** RF-09, RF-10, RF-13, RF-14, RNF-03, RNF-04, RNF-05. **Modelo** SEQ-03 M-03 M-05. **Técnica** Riesgo · integración. **Prioridad** P0. **Perfil** Orders / Inventory / Logistics.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Proyecto desechable, fila de stock de siete unidades, reserva consolidada. |
| Datos | Reinicio de broker, dos cancelaciones HTTP y dos copias del evento. |
| Pasos | Reiniciar, bloquear la fila al redeliver, cancelar concurrentemente y liberar; comparar stock, auditoría, cola y estado. |
| Esperado | 7/7, 0 reservas, un movimiento +1 y una auditoría; cola drenada; CANCELLED y 409 de empaque. |
| Obtenido | Sin imágenes de la validación en el host. La regresión histórica pasó 3/3 en 6ef0b35. |
| Estado | **BLOQUEADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/realtime-service/test) · [Expediente relacionado](../evidencias/v1/cierre-08c/reanudacion/regression-after.json) |
| Oráculo | [Contrato de cancelación](../../arquitectura.md) · [ACK y COMMIT en F08-C](../VALIDACION_V1.md#22-reanudación-y-cierre-de-fase-08-c) |
| Defecto | [HIST-REPOSICION](REGISTRO_DEFECTOS.md#hist-reposicion) |

## Pricing, CRM, Notification, Analytics y ubicación

### CT-F09-PRE-01

**Objetivo** Resolver promociones por alcance, prioridad y vigencia.

**Requisitos** RF-11. **Modelo** UC-04 ER-04. **Técnica** Tabla de decisión. **Prioridad** P1. **Perfil** ADMIN / comprador.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Precio base, dos promociones válidas y una inactiva. |
| Datos | Cotización con ámbitos y prioridades diferenciados y fecha fuera de vigencia. |
| Pasos | Cotizar durante y fuera de intervalo y cotejar total y promoción aplicada. |
| Esperado | Respeta alcance/prioridad/vigencia y retorna base si no aplica regla. |
| Obtenido | Cotización de servicio y pruebas de frontera existentes aprobadas. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/pricing-service/test) · [pricing](../evidencias/f09/logs/pricing.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-PRE-02

**Objetivo** Proteger elegibilidad y estado de uso del cupón.

**Requisitos** RF-12, RNF-03. **Modelo** UC-02 ER-04 SEQ-01. **Técnica** Estados · riesgo. **Prioridad** P0. **Perfil** CUSTOMER / sistema Orders.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Cupón asignado vigente y cliente diferente como control. |
| Datos | Cupón vigente, expirado, consumido, fuera de alcance y reservado por otro pedido. |
| Pasos | Cotizar con cada partición; observar si desplaza la promoción permitida. |
| Esperado | Solo cupón vigente, aplicable y disponible mejora la cotización conforme al contrato. |
| Obtenido | Reglas de elegibilidad y priorización aprobadas. La compensación cruzada y restauración se conservan en principal histórico. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/pricing-service/test) · [pricing](../evidencias/f09/logs/pricing.log) · [orders](../evidencias/f09/logs/orders.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-SEG-01

**Objetivo** Separar compradores y altas antes y después del corte.

**Requisitos** RF-16, RNF-01, RNF-06. **Modelo** UC-04 ER-07. **Técnica** Valores límite · tabla de decisión. **Prioridad** P1. **Perfil** ADMIN.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Reloj y compradores/no compradores sintéticos. |
| Datos | Compra antigua/reciente, alta antigua/reciente y fechas de fin de mes. |
| Pasos | Consultar segmento; comparar grupos y calcular el corte calendario. |
| Esperado | Solo se incluyen compradores/altas que superan la antigüedad exigida; el calendario respeta Ciudad de México. |
| Obtenido | Autoridad, grupos y fines de mes localmente aprobados. La igualdad explícita se traza en SEG-03. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/crm-service/test) · [crm](../evidencias/f09/logs/crm.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contrato de campañas](../../arquitectura.md#fase-12-campañas-y-notification) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-SEG-02

**Objetivo** Exigir clave de idempotencia al crear campaña.

**Requisitos** RF-16, RNF-03. **Modelo** UC-04 ER-07. **Técnica** Contrato · particiones. **Prioridad** P0. **Perfil** ADMIN.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Entrada válida de campaña y doble de transacción. |
| Datos | Sin Idempotency-Key, con campo ausente explícitamente. |
| Pasos | Invocar createCampaign sin clave; observar rechazo y ausencia de entrada en transacción. |
| Esperado | La clave requerida por arquitectura se valida antes de cualquier efecto. |
| Obtenido | La llamada llega a la transacción al fabricar una clave. El doble impide persistir o enviar. |
| Estado | **FALLIDO** |
| Automatización y evidencia | Reproductor de diagnóstico. [Pruebas relacionadas](../../../services/crm-service/test) · [Reproductor](../evidencias/f09/reproduccion-crm-key.test.ts.txt) · [Reproducción de la clave](../evidencias/f09/logs/crm-key.log) |
| Oráculo | [Contrato de campañas](../../arquitectura.md#fase-12-campañas-y-notification) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | [F09-CRM-01](REGISTRO_DEFECTOS.md#f09-crm-01) |

**Reevaluación F13-B · APROBADO en `ffd2687`.** El mismo oráculo pasa con cero llamadas al quitar la generación implícita. Las suites estándar de CRM y BFF incorporan los casos de clave ausente, vacía o con espacios, longitud fuera de límite, clave válida y autorización web. El ensayo HTTP con PostgreSQL aislado compara las tablas ante rechazo, creación, reintento y conflicto al cambiar el payload. Se conserva arriba el estado histórico de F09. [Ejecuciones y condiciones](../evidencias/f13/cierre-13b/README.md).

### CT-F09-SEG-03

**Objetivo** Distinguir alta y última compra exactamente en el corte.

**Requisitos** RF-16. **Modelo** UC-04 ER-07. **Técnica** Valores límite. **Prioridad** P1. **Perfil** ADMIN.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Referencia fija y dos cuentas sintéticas comparables. |
| Datos | Alta sin compras justo en el corte y última compra justo en el corte. |
| Pasos | Consultar segmento y comparar la pertenencia de ambas cuentas. |
| Esperado | Alta sin compra incluida; última compra exactamente en corte excluida. |
| Obtenido | La suite verifica grupos antiguos y recientes y aritmética de fin de mes. No hay corrida explícita en la igualdad. |
| Estado | **NO EJECUTADO** |
| Automatización y evidencia | Diseño o refuerzo pendiente. [Pruebas relacionadas](../../../services/crm-service/test) · [Expediente relacionado](../evidencias/f09/agente-tester.md) |
| Oráculo | [Contrato de campañas](../../arquitectura.md#fase-12-campañas-y-notification) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-NOT-01

**Objetivo** Registrar envío, simulación y fallo según modo.

**Requisitos** RF-17, RNF-04, RNF-05. **Modelo** UC-04 ER-08. **Técnica** Tabla de decisión · contrato. **Prioridad** P1. **Perfil** Notification / ADMIN consulta.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Proveedor sintético, email de prueba y mensaje de alta/invitación/campaña. |
| Datos | Modo SMTP de prueba y simulado; fallo recuperable y no entregable. |
| Pasos | Procesar fixtures; observar estado y evento resultante. |
| Esperado | Modo y resultado coherentes; fallos registran motivo y reintento cuando procede. |
| Obtenido | Servicios con dobles y proyecciones/contratos comprobados localmente. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/notification-service/test) · [notification](../evidencias/f09/logs/notification.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contrato de cuentas](../../cuentas-contrato.md) · [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-ANA-01

**Objetivo** Proyectar métricas sin doble conteo.

**Requisitos** RF-13, RNF-01, RNF-04, RNF-06. **Modelo** ER-09 UC-04. **Técnica** Caja blanca · riesgo. **Prioridad** P1. **Perfil** Sistema Analytics / ADMIN.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Eventos de pedidos y stock y ventana conocida. |
| Datos | Evento nuevo/repetido, reporte permitido y control de roles. |
| Pasos | Procesar; comparar agregado y condiciones del reporte. |
| Esperado | Una proyección lógica por evento; reportes operativos protegidos. |
| Obtenido | Agregación, reintentos y guardia de arquitectura comprobados en pruebas locales. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/analytics-service/test) · [analytics](../evidencias/f09/logs/analytics.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-UBI-01

**Objetivo** Restringir ubicación y degradar rutas externas.

**Requisitos** RF-15, RNF-01. **Modelo** SEQ-05 ER-06. **Técnica** Tabla de decisión · degradación. **Prioridad** P1. **Perfil** EMPLOYEE asignado / ADMIN / CUSTOMER.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Envío sintético y proveedor no disponible. |
| Datos | Coordenadas ficticias, proveedor sin configuración, consulta cliente. |
| Pasos | Simular publicación, consultar seguimiento propio y pedir ruta sin proveedor. |
| Esperado | Actor autorizado publica; cliente recibe su seguimiento sin coordenadas internas; se conserva dirección y última ubicación en operación. |
| Obtenido | Autorización y fallback de ruta locales. Mapa y GPS de navegador se conservan en V1. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Pruebas relacionadas](../../../services/logistics-service/test) · [logistics](../evidencias/f09/logs/logistics.log) · [Web y MDD](../evidencias/f09/logs/web.log) |
| Oráculo | [Contratos de arquitectura](../../arquitectura.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

## Calidad transversal

### CT-F09-CAL-01

**Objetivo** Conservar reparación de dependencias de producción.

**Requisitos** RNF-02, RNF-08. **Modelo** DEP-01. **Técnica** Riesgo · regresión. **Prioridad** P0. **Perfil** QA / CI.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Once lockfiles iguales a la revisión de cierre F08-C. |
| Datos | Lockfiles y reporte de auditoría 11/11. |
| Pasos | Cotejar huellas/revisión y conservar evidencia de auditoría. |
| Esperado | Lockfiles iguales y reporte aprobado para el árbol auditado. |
| Obtenido | Se cotejó identidad de lockfiles. La auditoría externa no se reejecutó. |
| Estado | **NO EJECUTADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Expediente relacionado](../evidencias/v1/cierre-08b/seguridad.md) |
| Oráculo | [Dictamen V1](../VALIDACION_V1.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | [HIST-SEGURIDAD](REGISTRO_DEFECTOS.md#hist-seguridad) |

### CT-F09-CAL-06

**Objetivo** Comprobar mecanismos de lote y caché versionada.

**Requisitos** RNF-06. **Modelo** ER-09 UC-04. **Técnica** Caja blanca · contratos. **Prioridad** P2. **Perfil** Sistema Catalog / Pricing.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Repositorio y caché simulados. |
| Datos | Lectura con hit/miss, reconexión de Redis y lote de cotizaciones. |
| Pasos | Consultar y actualizar versión; observar conteo de consultas por lote y relectura. |
| Esperado | Hit evita base; tras reconectar no revive datos viejos; el lote usa consultas agrupadas. |
| Obtenido | Caché versionada/reconexión, hit/miss y cotización por lote comprobados. No se midió latencia. |
| Estado | **APROBADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [catalog](../evidencias/f09/logs/catalog.log) · [pricing](../evidencias/f09/logs/pricing.log) |
| Oráculo | [Dictamen V1](../VALIDACION_V1.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-CAL-02

**Objetivo** Verificar formularios y estados con teclado y móvil.

**Requisitos** RNF-07. **Modelo** UC-01 UC-04. **Técnica** Caja negra · matrices. **Prioridad** P1. **Perfil** Visitante / EMPLOYEE / ADMIN.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Chromium, escritorio y móvil, stack aislado. |
| Datos | Tab, Enter y viewport móvil en alta, catálogo, inventario y gráficos. |
| Pasos | Navegar por teclado y observar foco, estados y control de formularios. |
| Esperado | Recorrido utilizable en esas vistas según comprobaciones previstas. |
| Obtenido | Gate histórico cubre teclado/móvil seleccionado; faltan controles integrales de accesibilidad. |
| Estado | **NO EJECUTADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Expediente relacionado](../evidencias/v1/cierre-08c/reanudacion/gate-retry-verification-phases-seven-browser.json) |
| Oráculo | [Dictamen V1](../VALIDACION_V1.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-CAL-03

**Objetivo** Arrancar stack con credenciales y recursos exclusivos.

**Requisitos** RNF-08. **Modelo** DEP-01. **Técnica** Caja negra · riesgo. **Prioridad** P1. **Perfil** QA.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Imágenes compatibles y credenciales independientes. |
| Datos | Perfil integration con puertos y recursos desechables. |
| Pasos | Validar configuración, arrancar, consultar salud y verificar aislamiento. |
| Esperado | Stack sano y recursos exclusivos sin efectos sobre el principal. |
| Obtenido | Daemon disponible, imágenes locales distintas. El arranque y aislamiento registrados en V1 son históricos. |
| Estado | **BLOQUEADO** |
| Automatización y evidencia | Automatización existente reutilizada o referenciada. [Expediente relacionado](../evidencias/v1/README.md) |
| Oráculo | [Dictamen V1](../VALIDACION_V1.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

### CT-F09-CAL-04

**Objetivo** Evaluar disponibilidad, latencia, retención y recuperación.

**Requisitos** RNF-09. **Modelo** DEP-01 SEQ-05 SEQ-06. **Técnica** Riesgo · medición. **Prioridad** P2. **Perfil** QA / dueño operativo.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Metas y plan de retención aprobados; fixtures, backups y reloj. |
| Datos | Serie de carga, retención de ubicación y respaldo coordinado. |
| Pasos | Medir percentiles y disponibilidad; verificar restauración y retención, y cotejar objetivos. |
| Esperado | Cumple valores aprobados para el entorno y todos los controles coordinados. |
| Obtenido | Sin metas aprobadas y retención/restauración coordinada completa. F08 aporta mediciones parciales. |
| Estado | **BLOQUEADO** |
| Automatización y evidencia | Diseño o refuerzo pendiente. [Expediente relacionado](../evidencias/v1/README.md) |
| Oráculo | [Dictamen V1](../VALIDACION_V1.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | [HIST-LATENCIA](REGISTRO_DEFECTOS.md#hist-latencia) |

### CT-F09-CAL-05

**Objetivo** Comparar comportamiento y apariencia V0/V1/V2.

**Requisitos** RNF-10. **Modelo** M-01 M-03 M-05. **Técnica** Paridad · modelos. **Prioridad** P2. **Perfil** QA.

| Campo | Especificación |
| --- | --- |
| Precondiciones | Tres árboles y fixtures homologados, criterios aprobados. |
| Datos | Mismos recorridos, capturas y eventos para las tres revisiones. |
| Pasos | Ejecutar matriz y contrastar salidas y diferencias aprobadas. |
| Esperado | Coincidencia según criterio o diferencias de mantenimiento inventariadas y aprobadas. |
| Obtenido | La revisión V2 y el contraste completo corresponden a la fase 12. |
| Estado | **BLOQUEADO** |
| Automatización y evidencia | Diseño o refuerzo pendiente. [Expediente relacionado](../evidencias/v1/MATRIZ_V0_V1.md) |
| Oráculo | [Dictamen V1](../VALIDACION_V1.md) · [Requisitos y reglas](../../../AUDITORIA_TECNICA.md#8-requisitos-funcionales-y-no-funcionales) |
| Defecto | — |

## Seguimiento de Fase 10

Los estados de las fichas anteriores corresponden a F09. La ejecución F10 añade la siguiente observación sin modificar su historia.

| Caso F09 | Estado con evidencia F10 | Evidencia |
| --- | --- | --- |
| AUT-06 | **APROBADO** | Ambas cookies en login real, más controles del oráculo en Chromium. |
| BOL-02 | **APROBADO** | Bolsa invitada fusionada y dos identidades con bolsas separadas. |
| PED-02 | **APROBADO** | Cantidad superior y variante agotada rechazadas desde checkout. |
| PP-07 | **APROBADO** | DELIVERED, lista vacía y acuse sostenido. |
| CAL-03 | **APROBADO** | Aislamiento comprobado y 24 servicios activos tras reconfirmar RabbitMQ. |
| VEN-01 | Conserva estado F09. F10 cubre venta sin cliente opcional. | USR-05 confirmó orden, stock y ausencia de envío. |
| EVT-09 | Conserva estado F09. F10 cubre ADMIN y CUSTOMER. | USR-10 recibió stock.updated y USR-11 obtuvo UNAUTHORIZED. Falta conexión anónima para la matriz íntegra. |
| CAL-02 | Conserva estado F09. F10 aporta cobertura parcial. | USR-06 ejercitó escritorio y móvil. |
| AUT-05, PP-06, EVT-03, EVT-08, SEG-03, CAL-01, CAL-04, CAL-05 | Conservan estado F09. | La simulación no ejecutó las variantes completas. |

[Resultados por perfil](SIMULACION_USUARIOS.md#matriz-de-resultados-por-perfil)

## Seguimiento de Fase 11

| Casos | Evidencia adicional aplicable a V1 y V2 |
| --- | --- |
| PP-01, PP-02, PP-05 y PP-07 | Los recorridos de entrega confirmaron despacho, guardias de transición y propiedad, `DELIVERED` versión 5, lista vacía con acuse visible, historial y outbox. |
| PP-03 y PP-04 | Se conserva la caracterización local del control de versión, update condicional y estados terminales. La carrera interactiva de PP-06 sigue abierta. |
| UBI-01 y CT-F11-LOG-01 | Seis casos de caracterización de forma y privacidad, más ubicación DEMO en Chromium, detalle completo de ADMIN/CUSTOMER y payload de outbox vinculado a PostgreSQL. Oráculos iguales en ambas revisiones. |
| INV-01, EVT-01 y EVT-09 parcial | Lectura de bajo stock con datos reales, venta física y actualizaciones de Socket.IO en contexto autorizado. |
| CAL-05 | V2 ya tiene SHA y árbol. Se conserva el contraste dirigido V1/V2. El estado integral depende de F12. |

[Caracterización CT-F11-LOG-01](../../../services/logistics-service/test/shipment-response-characterization.test.ts) · [Informe](../refactorizacion/INFORME_REFACTORIZACION.md) · [Comparación](../evidencias/f11/equivalencia.json)

## Seguimiento de Fase 12

La matriz F12 registra seis casos comunes en las tres revisiones y el oráculo adicional de HTTP, SQL y RabbitMQ. El acuse de PP-07 queda como diferencia de mantenimiento. AUT-06 emplea el mismo oráculo de cookies en V0/V1/V2. CAL-05 recibe evidencia funcional y visual de las escenas ejecutadas. CAL-04, PP-06 y SEG-02 conservan las limitaciones registradas. [Matriz diferencial](../evidencias/f12/MATRIZ_DIFERENCIAL.md)
