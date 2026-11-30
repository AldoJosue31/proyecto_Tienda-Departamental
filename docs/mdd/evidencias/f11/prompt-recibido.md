# FASE 11 — Refactorización controlada del software y construcción de V2

## 1. Contexto

Las fases 00 a 10 ya fueron realizadas.

La fase 10 terminó con:

- 11/11 perfiles simulados mediante Chromium.
- 8/8 casos Playwright únicos aprobados.
- 5/5 controles del oráculo de cookies aprobados.
- 13 capturas reales.
- Cinco casos pendientes de F09 recuperados completamente.
- Tres casos con evidencia parcial.
- Los tres pilotos MDD comprobados mediante recorridos reales.
- Ningún defecto funcional nuevo confirmado.

Referencias Git:

- Candidato MDD original: 9236355.
- Revisión funcional V1 validada: 6ef0b35b661edf74b1cd680c79945353890cba2f.
- Árbol funcional evaluado: 1345a9df168f24b43b316b7cb694c40f8d876802.
- Cierre documental de F08: 2bc83a3.
- Fase 09: 5b38469.
- Corrección de la aserción de cookies: 8f1d44b.
- Fase 10: c47d84f.
- Rama actual: feature/mdd-fase-10-simulacion-usuarios.

Lee obligatoriamente:

- AGENTS.md.
- AUDITORIA_TECNICA.md, especialmente los candidatos de refactorización.
- docs/mdd/ESTADO_PROYECTO.md.
- docs/mdd/PLAN_MAESTRO.md.
- docs/mdd/ARQUITECTURA_MDD.md.
- docs/mdd/VALIDACION_V1.md.
- docs/mdd/pruebas/PLAN_PRUEBAS.md.
- docs/mdd/pruebas/CATALOGO_CASOS_PRUEBA.md.
- docs/mdd/pruebas/REGISTRO_DEFECTOS.md.
- docs/mdd/pruebas/SIMULACION_USUARIOS.md.
- docs/mdd/MATRIZ_TRAZABILIDAD.md.

Consulta los informes de los pilotos únicamente cuando sean relevantes.

No repitas las fases anteriores.

## 2. Protección del proyecto

Verifica el estado real de Git.

Comprueba que el código funcional de la revisión actual corresponde a V1 validada y diferencia los cambios posteriores de documentación, pruebas y evidencias.

Crea una rama local:

feature/mdd-fase-11-refactorizacion

Conserva todos los commits y referencias históricas.

Identifica mediante SHA y árbol Git el punto de partida de la refactorización.

No sobrescribas modificaciones ajenas.

No realices push ni merge a main.

## 3. Rol y objetivo

Actúa como ingeniero sénior de software especializado en:

- Refactorización.
- Arquitectura limpia.
- Principios SOLID.
- Separación de responsabilidades.
- TypeScript y NestJS.
- Microservicios.
- Desarrollo Basado en Modelos.
- Pruebas de caracterización.
- Mantenibilidad.
- Equivalencia funcional.

El objetivo es construir una versión V2 que presente una mejora estructural demostrable respecto a V1, conservando su comportamiento observable.

La refactorización debe ser independiente de las transformaciones MDD realizadas durante las fases 05 a 07 y de las correcciones de mantenimiento de F08.

No confundas refactorización con implementación de nuevas funcionalidades o corrección de defectos.

## 4. Selección del candidato de refactorización

Recupera los candidatos identificados en AUDITORIA_TECNICA.md.

Evalúa un conjunto reducido de oportunidades reales, preferentemente en logistics-service.

Considera:

- Métodos excesivamente extensos.
- Responsabilidades mezcladas.
- Complejidad ciclomática.
- Anidamiento innecesario.
- Duplicación de lógica.
- Orquestación difícil de comprender.
- Transformaciones y mapeos repetidos.
- Acoplamiento evitable.
- Funciones puras que puedan extraerse.
- Dificultad de testing y mantenimiento.

Selecciona una refactorización significativa, acotada y verificable.

Justifica la selección considerando:

- Beneficio estructural.
- Riesgo.
- Cobertura de pruebas existente.
- Facilidad para comprobar equivalencia.
- Impacto sobre los pilotos MDD.
- Posibilidad de reversión.

No selecciones Logistics de manera obligatoria si existe un candidato más apropiado.

No realices una refactorización artificial únicamente para producir cambios.

No refactorices los diez microservicios.

## 5. Diagnóstico previo

Antes de modificar código, identifica:

- Archivos afectados.
- Clases y funciones.
- Responsabilidades actuales.
- Dependencias.
- Puntos de acoplamiento.
- Complejidad estructural.
- Problemas concretos de mantenibilidad.
- Contratos públicos.
- Efectos secundarios.
- Invariantes.
- Casos de prueba relacionados.

Genera una descripción técnica del estado anterior.

Cuando resulte útil, utiliza un diagrama pequeño de clases o componentes para representar la estructura original.

No vuelvas a generar los 41 diagramas UML del proyecto.

Establece criterios verificables de mejora antes de intervenir.

## 6. Mediciones de mantenibilidad

Utiliza indicadores reproducibles mediante las herramientas existentes.

Considera, cuando sean aplicables:

- Complejidad ciclomática.
- Complejidad cognitiva, si existe una herramienta compatible.
- Profundidad de anidamiento.
- Número de responsabilidades.
- Duplicación.
- Dependencias.
- Facilidad de testing.
- Tamaño de funciones como indicador complementario.

Registra las herramientas, versiones y comandos utilizados.

Compara exactamente el mismo alcance antes y después.

No inventes métricas.

No utilices únicamente la reducción de líneas de código como prueba de mejora.

No declares que una función es mejor solo porque fue dividida en múltiples funciones.

No introduzcas herramientas o dependencias pesadas salvo necesidad justificada.

## 7. Pruebas de caracterización sobre V1

Antes de modificar la implementación, ejecuta las pruebas pertinentes de V1.

Reutiliza:

- Las suites existentes.
- Los 17 casos dirigidos de Logistics, cuando corresponda.
- Las pruebas MDD.
- Los casos formales de F09.
- Los recorridos Playwright de F10.
- Las evidencias de integración anteriores.

Añade únicamente pruebas necesarias para cubrir comportamientos relevantes del candidato que todavía no estén suficientemente caracterizados.

Comprueba, según el alcance:

- Entradas válidas.
- Entradas inválidas.
- Resultados.
- Códigos HTTP.
- Mensajes de error.
- Autorización.
- Estados.
- Persistencia.
- Transacciones.
- Eventos.
- Historial.
- Concurrencia.
- Efectos secundarios.

Conserva los oráculos y datos de prueba.

Registra resultados reales, comandos, códigos de salida y revisión evaluada.

No modifiques la implementación hasta establecer una línea base fiable.

## 8. Diseño de la refactorización

Define previamente:

- Estructura propuesta.
- Responsabilidades que serán separadas.
- Funciones o componentes que serán extraídos.
- Dependencias que serán conservadas.
- Invariantes.
- Contratos que permanecerán intactos.
- Riesgos.
- Estrategia de reversión.

Prioriza cambios como:

- Extract Function.
- Extract Class, cuando esté justificado.
- Separación de cálculos puros y operaciones con efectos secundarios.
- Simplificación de condiciones.
- Eliminación de duplicación realmente equivalente.
- Separación de responsabilidades de orquestación y transformación de datos.

Evita introducir capas, interfaces o patrones de diseño innecesarios.

No cambies la arquitectura general del sistema.

## 9. Implementación controlada

Realiza exclusivamente la refactorización seleccionada.

Conserva:

- Reglas comerciales.
- Contratos HTTP.
- DTO.
- Códigos y mensajes de error.
- Autorización.
- Persistencia.
- Orden observable de las validaciones.
- Transacciones.
- Bloqueos.
- Control de versiones.
- Idempotencia.
- Historial.
- Eventos.
- Outbox.
- ACK y NACK.
- Recuperación ante fallos.
- Apariencia visual.
- Navegación.
- Comportamiento observable.

No modifiques esquemas PostgreSQL, migraciones ni topología RabbitMQ salvo que la intervención resulte imposible sin hacerlo; en ese caso selecciona otro candidato de menor riesgo.

No realices actualizaciones de dependencias.

No introduzcas nuevas funcionalidades.

## 10. Protección de los pilotos MDD

Conserva:

### M-01 — Logistics

- El consumo efectivo de pick-pack.generated.ts.
- La política generada evaluateChangeStatus.
- Las transiciones y guardias.
- Los controles de concurrencia.
- La autorización.

### M-03 — Inventory

- availableStock.
- isLowStock.
- Los límites generados.
- Las restricciones SQL.
- Las operaciones atómicas.

### M-05 — RabbitMQ y Realtime

- El contrato generado.
- El binding generado.
- La compatibilidad entre productor y consumidor.
- Los mecanismos de publicación y consumo.

No reemplaces código generado por implementaciones manuales.

No modifiques directamente los artefactos generados.

No rediseñes la infraestructura MDD.

Si la refactorización afecta alguno de sus consumidores, comprueba que el modelo siga determinando efectivamente su comportamiento.

## 11. Verificación posterior

Ejecuta exactamente las mismas pruebas de caracterización realizadas sobre V1.

Utiliza:

- Mismos datos.
- Mismos casos.
- Mismas expectativas.
- Mismos roles.
- Mismas condiciones relevantes.

Compara campo por campo los resultados observables.

Normaliza únicamente elementos no deterministas debidamente justificados.

No elimines diferencias relevantes durante la normalización.

No cambies las expectativas para conseguir resultados favorables.

Si detectas una regresión, corrige o revierte la refactorización correspondiente.

## 12. Comparación estructural antes y después

Ejecuta nuevamente las mediciones de mantenibilidad.

Genera una comparación que incluya:

- Indicador.
- Resultado V1.
- Resultado V2.
- Diferencia.
- Método de medición.
- Evidencia.
- Interpretación.

Explica qué mejoró, por qué y cuáles son las limitaciones de las métricas utilizadas.

Documenta también cualquier aumento de complejidad o desventaja introducida.

La mejora estructural debe estar respaldada por el código y no solamente por afirmaciones documentales.

## 13. Validación técnica

Ejecuta las verificaciones correspondientes al alcance:

- Pruebas de caracterización.
- Pruebas completas de los paquetes afectados.
- Pruebas de contratos pertinentes.
- npm run mdd:check.
- npm run mdd:test.
- Lint.
- Typecheck.
- Builds de los servicios afectados.
- Pruebas dirigidas de integración.
- Recorridos Playwright relevantes.

Verifica que los tres pilotos MDD permanezcan intactos.

Utiliza RabbitMQ y PostgreSQL reales cuando el candidato afecte operaciones distribuidas o persistencia.

No presentes resultados obtenidos mediante mocks como pruebas reales de integración.

La ejecución completa de las suites comparables entre V0, V1 y V2 corresponde a la fase 12.

## 14. Defectos y pendientes conocidos

Mantén documentados:

- F09-CRM-01: falta de clave de idempotencia en CRM.
- Ventana de concurrencia del tablero Pick & Pack.
- RNF-09: objetivos y mediciones pendientes.
- RNF-10: comparación integral V0/V1/V2 pendiente.

F09-QA-A01 fue corregido mediante una modificación independiente de testing en F10.

No corrijas los defectos pendientes dentro de esta refactorización.

Si detectas un defecto nuevo, documéntalo y determina si afecta la equivalencia.

No atribuyas mejoras funcionales a una refactorización que debe conservar el comportamiento.

## 15. Protección de Docker y almacenamiento

En F10 se reportaron:

- 24 contenedores principales.
- 11 volúmenes.
- 22 redes.
- 34,34 GB libres en C:.

Comprueba los valores actuales antes de realizar operaciones pesadas.

Reutiliza imágenes y capas compatibles.

Reconstruye exclusivamente los componentes necesarios.

Utiliza entornos aislados y datos sintéticos para las pruebas de integración.

Monitoriza el almacenamiento durante las compilaciones.

No permitas que el disco vuelva a agotarse.

No alteres los recursos principales.

No utilices comandos globales de limpieza destructiva.

Elimina únicamente recursos temporales creados por esta fase cuando esté permitido.

## 16. Identificación de V2

Cuando las verificaciones dirigidas estén aprobadas, establece un commit funcional independiente que identifique la versión candidata V2.

Registra:

- SHA completo.
- Árbol Git.
- Commit funcional de referencia V1.
- Punto de partida con las pruebas y documentación de F10.
- Archivos modificados.
- Alcance.
- Verificaciones ejecutadas.
- Diferencias estructurales.
- Evidencias.
- Limitaciones.

Diferencia el commit funcional de V2 de los commits exclusivamente documentales.

No declares V2 completamente validada antes de realizar la comparación integral de F12.

## 17. Documentación

Genera:

docs/mdd/refactorizacion/INFORME_REFACTORIZACION.md

Incluye:

1. Objetivo.
2. Selección del candidato.
3. Diagnóstico estructural.
4. Estado anterior.
5. Técnicas de refactorización aplicadas.
6. Diseño resultante.
7. Archivos modificados.
8. Fragmentos de código antes y después.
9. Diagramas comparativos, cuando aporten valor.
10. Invariantes.
11. Mediciones de mantenibilidad.
12. Pruebas de caracterización.
13. Resultados posteriores.
14. Equivalencia observada.
15. Riesgos y limitaciones.
16. Estrategia de reversión.
17. Identificación de V2.
18. Preparación para la fase 12.

Almacena las evidencias sanitizadas en:

docs/mdd/evidencias/f11/

Actualiza:

- ESTADO_PROYECTO.md.
- BITACORA.md.
- PROMPTS.md.
- DECISIONES.md.
- MATRIZ_TRAZABILIDAD.md.
- MATRIZ_CUMPLIMIENTO.md.
- Catálogo de casos de prueba, cuando corresponda.

Registra el prompt realmente utilizado y las decisiones tomadas.

## 18. Optimización del consumo de tokens

- No repitas la auditoría técnica.
- No vuelvas a analizar los diez microservicios.
- No repitas los 11 perfiles de F10.
- No repitas el gate completo de integración si no es necesario para la intervención.
- Reutiliza las pruebas existentes.
- Inspecciona únicamente archivos relevantes.
- Prioriza una refactorización significativa.
- No utilices subagentes innecesariamente.
- Guarda logs extensos en archivos.
- No amplíes el alcance.
- No rediseñes la infraestructura MDD.

## 19. Criterios de aceptación

La fase estará completada cuando:

1. Exista un candidato de refactorización justificado.
2. Se haya establecido una línea base V1.
3. Se hayan ejecutado pruebas antes de modificar el código.
4. Exista una mejora estructural demostrable.
5. La refactorización sea independiente de MDD y del mantenimiento correctivo.
6. Las mismas pruebas posteriores estén aprobadas.
7. No existan regresiones comprobadas dentro del alcance.
8. Los tres pilotos MDD permanezcan operativos.
9. Los contratos, seguridad y apariencia permanezcan intactos.
10. Las mediciones sean reproducibles.
11. V2 esté identificada mediante Git.
12. La documentación y evidencias estén actualizadas.
13. Exista una estrategia preparada para comparar V0, V1 y V2.

Si algún criterio obligatorio está bloqueado, registra su estado real.

## 20. Entrega

Al finalizar, presenta:

- Candidato seleccionado.
- Justificación.
- Archivos refactorizados.
- Técnicas aplicadas.
- Comparación estructural antes y después.
- Mediciones de mantenibilidad.
- Pruebas ejecutadas antes y después.
- Diferencias funcionales observadas.
- Resultados de integración.
- Estado de los tres pilotos MDD.
- SHA y árbol de V2.
- Commits locales.
- Estado de Docker y almacenamiento.
- Defectos y limitaciones.
- Preparación para la fase 12.

Crea los commits locales correspondientes cuando los criterios de aceptación estén satisfechos.

No incluyas secretos ni modificaciones ajenas.

No realices push ni merge.

Ejecuta exclusivamente la fase 11.

No avances a la fase 12 sin autorización.
