# Registro de defectos e incidencias · Fase 09

Revisión funcional comprobada: fbd932c (mismo contenido fuera de docs/mdd que 6ef0b35). Severidad describe impacto comprobado. Clasificación y prioridad pueden revisarse al ampliar la evidencia.

## F09-CRM-01

**Descripción** El contrato de arquitectura requiere Idempotency-Key en la creación de campañas. CRM genera una clave si falta y alcanza la transacción. El BFF también normaliza una ausencia a una clave nueva. **Requisitos** RF-16, RNF-03. **Severidad** Media. **Prioridad** P1. **Clasificación** Discrepancia contractual preexistente en fbd932c y 6ef0b35. **Caso** [CT-F09-SEG-02](CATALOGO_CASOS_PRUEBA.md#ct-f09-seg-02).

1. En copia temporal con el lockfile de CRM, copiar el [reproductor](../evidencias/f09/reproduccion-crm-key.test.ts.txt) a test/f09-campaign-key.repro.test.ts.
2. Ejecutar desde services/crm-service: `node node_modules/vitest/vitest.mjs run test/f09-campaign-key.repro.test.ts --reporter=verbose`.
3. Comparar llamada positiva con clave explícita y llamada con la misma entrada válida sin clave. El doble detiene cualquier acceso real a datos.

**Esperado** Si el requisito aplica a esta frontera, rechazo previo a iniciar la transacción. **Obtenido** La variante sin clave alcanzó una vez withTransaction, igual que el control positivo. La prueba esperaba cero y devolvió 1. La observación no establece que se haya creado una campaña o enviado correo. Revisar qué frontera debe exigir la clave. Si el contrato sigue vigente, validar ausencia explícitamente y agregar control HTTP con comparación de outbox. La discrepancia no bloquea F10 con una clave explícita y deja abierto el caso negativo de ese perfil. [Contrato](../../arquitectura.md#fase-12-campañas-y-notification) · [Servicio](../../../services/crm-service/src/crm/crm.service.ts#L57) · [BFF](../../../src/app/api/crm/campaigns/route.ts#L17) · [Salida de reproducción](../evidencias/f09/logs/crm-key.log)

## F09-QA-A01

**Descripción** La aserción de cookies de Playwright acepta un conjunto vacío o incompleto. **Requisitos** RF-02, RNF-02. **Severidad** Media, sobre calidad de evidencia. **Prioridad** P1. **Clasificación** Error de prueba preexistente en fbd932c y 6ef0b35. **Casos** [CT-F09-AUT-06](CATALOGO_CASOS_PRUEBA.md#ct-f09-aut-06) y [CT-F09-AUT-07](CATALOGO_CASOS_PRUEBA.md#ct-f09-aut-07).

1. Ejecutar el comando Node documentado por el agente con la expresión del caso existente.
2. Comparar el resultado con tres arreglos: vacío, solo cookie de acceso marcada HttpOnly y solo refresh sin HttpOnly.
3. Cotejar con el requisito de presencia y atributo de ambas cookies.

**Esperado** Las tres configuraciones deben fallar. **Obtenido** La expresión devolvió true para vacío y para solo acceso con HttpOnly, y false para refresh sin HttpOnly. El hallazgo invalida esa aserción como evidencia suficiente de presencia de ambas cookies. Fortalecer el caso por nombre exacto y ejecutar el recorrido en el stack aislado. La calidad de la evidencia de cookies queda abierta para F10. [Aserción existente](../../../e2e/accounts/onboarding.spec.ts#L132) · [Comando y salida 0 del reproductor que confirma el falso positivo](../evidencias/f09/agente-tester.md#f09-qa-a01)

## Clasificación de entorno

La comparación de node_modules instalado con los lockfiles descubrió versiones diferentes. Se preservó la corrida del agente y se reconfirmaron las suites en la copia desechable con npm ci. La descarga de imágenes de F08-C no formó parte de F09. Las 12 etiquetas locales de aplicación no coincidieron con los IDs de configuración de las 12 imágenes registradas en el gate. El intento de listar phases-seven también exigió la base aislada al importar su fixture. Estas condiciones limitan la ejecución de integración y navegador de F09. El expediente de F08-C conserva su propio dictamen. [Ejecuciones](../evidencias/f09/README.md) · [Inspección Docker](../evidencias/f09/entorno.json)

## Referencias de regresión

### HIST-PP-409

**RF-14, RNF-01.** Rechazo legítimo por versión anterior, conservado como regresión. La espera del caso original corrige la sincronización del ensayo. [Diagnóstico](../evidencias/f05/DIAGNOSTICO_HTTP_409.md)

### HIST-PP-UI

**RF-14.** Ventana de concurrencia preexistente de interfaz, abierta. Asignar y pulsar Empacar antes de recibir la confirmación puede emitir la versión anterior. El 409 contiene la escritura y el usuario puede reintentar tras sincronizar. Prioridad P1. [Diagnóstico y traza](../evidencias/f05/DIAGNOSTICO_HTTP_409.md#clasificación-y-puerta-de-integración)

### HIST-ENTREGA

**RF-14, RNF-07.** Desaparición del acuse tras completar la última entrega. Corregida en F08-B, con E2E reforzado y serie principal de 7/7 en su cierre. [Evidencia F08-B](../evidencias/v1/cierre-08b/README.md)

### HIST-SEGURIDAD

**RNF-02, RNF-08.** Auditoría de dependencias de producción corregida en mantenimiento. Las once comprobaciones previas aprobaron sobre los lockfiles de la revisión validada. Referencia por revisión y fecha. [Informe de seguridad F08-B](../evidencias/v1/cierre-08b/seguridad.md)

### HIST-AMQP

**RF-10, RNF-04.** La entrega antes de resolver consume podía omitir la restitución y dejarla sin confirmación. F08-C capturó el canal de entrega y conservó confirmación tras restitución o confirmación del retry. Tres regresiones nuevas aíslan las ramas de liquidación en F09. [Corrección y expediente](../VALIDACION_V1.md#22-reanudación-y-cierre-de-fase-08-c)

### HIST-REPOSICION

**RF-09, RF-10, RF-14, RNF-03/04/05.** F08-B observó 6/7 unidades y un mensaje sin ACK. F08-C confirmó 3/3 con siete unidades, cero reservas, una restitución auditada, una cancelación lógica, ACK, deduplicación y terminal conservado. [Antes](../evidencias/v1/cierre-08c/reanudacion/regression-before.json) · [Después](../evidencias/v1/cierre-08c/reanudacion/regression-after.json)

### HIST-LATENCIA

**RNF-09.** La primera corrida del gate de F08-C falló el umbral de Dashboard y la reconfirmación aprobó. Objetivos, retención temporal, recuperación coordinada y mediciones restantes siguen pendientes. [Contraste de gate](../evidencias/v1/cierre-08c/reanudacion/contraste-gate.json)

No se observó una regresión funcional crítica nueva en la selección ejecutada. La aceptación operativa conserva el dictamen preexistente para la revisión validada y los límites de F09.

## Seguimiento de Fase 10

- **F09-QA-A01, corregido en pruebas.** Chromium reprodujo 3 falsos positivos. La aserción corregida pasó 5 controles y el flujo real de alta/login. Commit `8f1d44b`. [Reporte](../evidencias/simulacion-usuarios/cookies-chromium.json)
- **F09-CRM-01, abierto.** Sin cambio de implementación ni creación de campañas. **HIST-PP-UI**, **RNF-09** y **RNF-10** mantienen su condición.
- **F10-ENT-01, entorno recuperado.** El primer Compose perdió la condición saludable del broker; una reconfirmación sobre el mismo proyecto aprobó. [Arranque](../evidencias/simulacion-usuarios/f10-up.log) · [Reintento](../evidencias/simulacion-usuarios/f10-up-retry.log)
- **F10-QA-01 y F10-QA-02, errores de sincronización de prueba corregidos.** Reparto esperaba antes de la primera publicación DEMO y salida reevaluaba la ruta antes de que desaparecieran las cookies. Se esperaron las señales pertinentes y aprobaron en reconfirmación. [Diagnóstico](../evidencias/simulacion-usuarios/f10-diagnostico.json) · [Reconfirmación](../evidencias/simulacion-usuarios/f10-final-profiles.json)

## Seguimiento de Fase 12

- **F09-CRM-01, abierto.** V2 reprodujo el acceso al doble de transacción con la clave ausente. Se ejecutó el oráculo de F09 y se detuvo antes de escribir o remitir campañas. La implementación de CRM coincide en V0/V1/V2. [Diagnóstico](../evidencias/f12/v2/crm-f09-diagnostic.log)
- **HIST-PP-UI, abierto.** La campaña comparable espera la asignación antes de avanzar. El control de versión conserva el oráculo dirigido, y la ventana interactiva mantiene su condición histórica. [Matriz](../evidencias/f12/MATRIZ_DIFERENCIAL.md)
- **HIST-ENTREGA, mantenimiento preservado.** V0, V1 y V2 llegaron a DELIVERED versión 5. El acuse quedó visible tras el vaciado en V1/V2. [Comparación](../evidencias/f12/diferencial.json)
- **F12-QA-01, fallo transitorio recuperado.** El recorrido de visitante de V2 falló en el primer intento y aprobó con los mismos datos, pasos e imagen. La causa exacta queda sin confirmar. [Primer reporte](../evidencias/f12/v2/browser.json) · [Reintento](../evidencias/f12/v2/retry-USR-01/browser.json)
- **F12-ENT-01, arranques recuperados.** Los primeros arranques se detuvieron en las comprobaciones de salud de RabbitMQ en V0, Logistics en V1 y Catalog en V2. F12 conservó las salidas y reconfirmó los tres stacks. [Expediente](../evidencias/f12/README.md)
- **RNF-09 y RNF-10.** Se conservan el alcance de mediciones y las limitaciones visuales y de cobertura declaradas en el dictamen. [Resultados](../RESULTADOS_REGRESION.md)

## Seguimiento de Fase 13

- **F09-CRM-01 permanece abierto.** El doble de F12 conserva su aplicabilidad por identidad de código. La clave es obligatoria en el contrato vigente. QG-CR-01 falla y bloquea un dictamen favorable. La probabilidad de duplicados en operación carece de medición. La decisión de tratamiento y contrato queda pendiente del responsable.
- **HIST-PP-UI permanece abierto.** El conflicto optimista protege los cambios y permite reintento. Evaluación de severidad media sobre el flujo interactivo, con frecuencia operativa desconocida. La prioridad y el tratamiento corresponden al responsable del tablero.

[Impacto y mitigación](../ACTA_CONTROL_CALIDAD.md#defectos-riesgos-residuales-y-decisión) · [Criterios](../MATRIZ_CONTROL_CALIDAD.md).

## Seguimiento de Fase 13-B

- **F09-CRM-01 corregido y verificado en mantenimiento.** BFF y CRM exigen clave explícita y conservan la autorización, límite de longitud y deduplicación. La reproducción original pasó de una llamada a transacción sin clave a cero. Las suites obligatorias detectan el comportamiento previo y PostgreSQL aislado confirmó cero escrituras ante rechazos y un único outbox ante reintentos. QG-CR-01 aprobado para `ffd2687`. El defecto sigue reproducible en la referencia histórica V2. [Evidencias F13-B](../evidencias/f13/cierre-13b/README.md).
- **HIST-PP-UI sigue abierto.** Conserva su 409 protector, su alcance interactivo y el tratamiento pendiente registrado en F13. [Matriz](../MATRIZ_CONTROL_CALIDAD.md#reevaluación-f13-b).
