# Registro de prompts

Cada entrada identifica el texto de instrucción realmente utilizado, su procedencia, el ejecutor y el resultado asociado. Para futuras entradas, registrar fase, fecha, ID, rol, ejecutor real, versión del modelo cuando esté confirmada, insumos, salida y referencia a la bitácora. Si hace falta redactar información sensible, marcar explícitamente la redacción.

## P-MDD-00 · Preparación

**Fecha** 27 de noviembre de 2026 (Ciudad de México). **Origen** chat de Codex «Preparar proyecto para MDD». **Ejecutor** agente principal, sin subagentes. **Resultado** [bitácora de Fase 00](BITACORA.md#ejecución-mdd-00-01).

````markdown
# FASE 00 — Preparación del proyecto de Desarrollo Basado en Modelos

Actúa como ingeniero sénior de software y coordinador del proyecto académico.

Lee AUDITORIA_TECNICA.md, AGENTS.md, README.md y los documentos relevantes del repositorio. No repitas la auditoría técnica.

El objetivo es adaptar la tienda departamental existente a Desarrollo Basado en Modelos mediante agentes de IA, transformaciones reproducibles de modelos a código, pruebas, refactorización, regresión, control de calidad y documentación profesional.

Establece como alcance:

- M-01: modelado funcional de Pick & Pack en Logistics.
- M-03: modelado estructural de Inventory.
- M-05: modelado arquitectónico de Inventory → RabbitMQ → Realtime.

Crea una rama feature/desarrollo-basado-en-modelos mediante una estrategia segura que conserve los cambios del usuario.

Identifica y registra la versión original V0 mediante su SHA y árbol Git.

Crea:

- docs/mdd/PLAN_MAESTRO.md
- docs/mdd/ESTADO_PROYECTO.md
- docs/mdd/BITACORA.md
- docs/mdd/PROMPTS.md
- docs/mdd/DECISIONES.md
- docs/mdd/MATRIZ_TRAZABILIDAD.md
- docs/mdd/MATRIZ_CUMPLIMIENTO.md

Establece en AGENTS.md, sin eliminar sus instrucciones existentes, las siguientes reglas persistentes:

1. Leer ESTADO_PROYECTO.md antes de cada fase.
2. No repetir análisis anteriores.
3. Inspeccionar únicamente los archivos necesarios.
4. No modificar la apariencia visual ni eliminar funcionalidades.
5. Conservar tecnologías, contratos, reglas comerciales y seguridad.
6. No realizar pruebas destructivas sobre el entorno principal.
7. No inventar resultados, agentes ni evidencias.
8. Registrar los prompts realmente utilizados, comandos, resultados y decisiones.
9. No utilizar más de dos subagentes simultáneamente y delegar únicamente cuando aporte valor.
10. Ejecutar pruebas específicas durante el desarrollo y suites completas en puntos de validación.
11. No realizar push, merge definitivo ni despliegues sin autorización.
12. Actualizar ESTADO_PROYECTO.md y BITACORA.md al finalizar cada fase.
13. Guardar logs extensos en archivos y utilizar resúmenes concisos.
14. Ejecutar únicamente la fase solicitada.

Define las fases 00 a 15 correspondientes al proceso académico: preparación, baseline, UML, diseño MDD, generadores, tres pilotos, validación, testing, simulación, refactorización, regresión, calidad, documentación y auditoría.

Documenta los roles de analista, arquitecto, modelador, desarrollador, tester, simulador, refactorizador, responsable de calidad y documentador. Distingue roles conceptuales de subagentes realmente ejecutados.

Registra este prompt y, si está disponible, el prompt original de auditoría. No inventes registros anteriores.

No modifiques todavía el código funcional.

Finaliza únicamente cuando la estructura de coordinación, protección y seguimiento esté preparada. No avances a la fase 01.
````

## P-AUD-01 · Auditoría técnica original

**Procedencia** mensaje inicial del usuario recuperado del historial del chat de Codex «Auditar proyecto de tienda». **Evidencia producida** [AUDITORIA_TECNICA.md](../../AUDITORIA_TECNICA.md), con corte al 27 de noviembre de 2026. El informe indica que la auditoría se hizo sin delegación. Este registro conserva el encargo original como antecedente de Fase 00.

````markdown
# Auditoría técnica integral del proyecto existente

Actúa como un arquitecto de software sénior, ingeniero de software especializado en Desarrollo Dirigido por Modelos (MDD/MDE), analista de sistemas y especialista en aseguramiento de calidad (QA).

## Contexto

El proyecto existente consiste en una plataforma web de una tienda departamental que será utilizada como proyecto universitario de la materia Desarrollo Basado en Modelos.

Posteriormente, se deberá adaptar el proyecto para cumplir con los siguientes requisitos académicos:

- Desarrollo de software basado en modelos.
- Transformación de modelos funcionales, estructurales y arquitectónicos en código real.
- Automatización mediante agentes de inteligencia artificial.
- Ejecución y validación del software.
- Agentes especializados en testing.
- Simulación de usuarios con diferentes perfiles.
- Diseño y ejecución de casos de prueba.
- Refactorización controlada del código.
- Pruebas de regresión antes y después de refactorizar.
- Control y autorización de calidad de nuevas versiones.
- Documentación de todos los prompts, scripts, procesos, decisiones y resultados.
- Presentación profesional del proyecto en GitHub.

## Objetivo de esta etapa

Realizar una auditoría técnica exhaustiva del proyecto actual para obtener toda la información necesaria para diseñar posteriormente un plan maestro de desarrollo, modelado, automatización, pruebas y documentación.

En esta etapa NO debes implementar nuevas funcionalidades ni modificar el código fuente.

## Instrucciones de análisis

### 1. Inventario tecnológico

Identifica:

- Lenguajes de programación.
- Frameworks y sus versiones.
- Librerías y dependencias.
- Tecnologías frontend y backend.
- Motor y tecnología de base de datos.
- ORM, si existe.
- Sistemas de autenticación y autorización.
- APIs internas y externas.
- Servicios de terceros.
- Herramientas de compilación y empaquetado.
- Gestores de dependencias.
- Infraestructura y servicios de despliegue.
- Herramientas de testing existentes.
- Herramientas de desarrollo y automatización.
- Versiones de los entornos de ejecución.

Diferencia las tecnologías realmente utilizadas de aquellas que únicamente están instaladas como dependencias.

### 2. Estructura del proyecto

Analiza la estructura completa de directorios y archivos relevantes.

Identifica:

- Organización del código.
- Puntos de entrada.
- Configuraciones.
- Componentes.
- Páginas y vistas.
- Controladores.
- Servicios.
- Modelos.
- Rutas.
- Middlewares.
- Utilidades.
- Scripts.
- Migraciones.
- Pruebas.
- Documentación existente.

Genera un árbol de directorios simplificado y explica las responsabilidades de cada sección.

Excluye archivos generados, dependencias instaladas, archivos binarios y contenido irrelevante.

### 3. Arquitectura de software

Determina:

- Tipo de arquitectura implementada.
- Patrones arquitectónicos.
- Patrones de diseño.
- Separación de responsabilidades.
- Comunicación entre componentes.
- Flujo de información.
- Gestión de estados.
- Comunicación entre frontend y backend.
- Persistencia de datos.
- Dependencias entre módulos.
- Límites del sistema.

Genera un diagrama preliminar de arquitectura utilizando Mermaid, sustentado exclusivamente en la implementación real.

### 4. Inventario funcional

Identifica todas las funcionalidades existentes de la tienda departamental.

Para cada funcionalidad especifica:

- Nombre.
- Descripción.
- Actor involucrado.
- Archivos responsables.
- Flujo principal.
- Reglas de negocio.
- Dependencias.
- Estado de implementación.

Clasifica cada funcionalidad como:

- Implementada y verificada.
- Implementada, pero no verificada.
- Parcialmente implementada.
- Simulada o dependiente de datos ficticios.
- No implementada.

No supongas que una funcionalidad existe únicamente porque aparece en la interfaz visual.

### 5. Actores y perfiles de usuario

Identifica los actores reales del sistema, sus roles, permisos, restricciones, interacciones y posibles flujos de uso.

Determina qué perfiles podrían ser simulados posteriormente por agentes testers.

### 6. Base de datos

Analiza, cuando exista:

- Esquema.
- Tablas y entidades.
- Atributos.
- Tipos de datos.
- Llaves primarias y foráneas.
- Relaciones.
- Restricciones.
- Índices.
- Migraciones.
- Reglas de seguridad.
- Operaciones CRUD.
- Datos de prueba.

Genera un diagrama entidad-relación preliminar utilizando Mermaid.

Si el proyecto utiliza datos simulados o almacenamiento local, documenta esta situación.

### 7. Requisitos del sistema

Extrae de la implementación existente:

- Requisitos funcionales.
- Requisitos no funcionales identificables.
- Reglas de negocio.
- Restricciones técnicas.
- Dependencias externas.
- Limitaciones.

Asigna identificadores únicos a los requisitos y diferencia los requisitos comprobados de los inferidos.

### 8. Evaluación de calidad del código

Analiza:

- Legibilidad.
- Mantenibilidad.
- Modularidad.
- Reutilización.
- Acoplamiento.
- Cohesión.
- Duplicación de código.
- Complejidad.
- Código muerto.
- Gestión de errores.
- Validaciones.
- Seguridad.
- Rendimiento.
- Accesibilidad.
- Consistencia de estilos y convenciones.
- Deuda técnica.

Identifica candidatos concretos para una futura refactorización, priorizando aquellos que permitan demostrar mejoras sin alterar el comportamiento funcional ni la apariencia visual existente.

No realices todavía ninguna refactorización.

### 9. Evaluación del estado de las pruebas

Identifica:

- Pruebas unitarias.
- Pruebas de integración.
- Pruebas funcionales.
- Pruebas end-to-end.
- Pruebas de seguridad.
- Cobertura existente.
- Configuraciones de testing.
- Automatizaciones.
- Flujos críticos sin pruebas.

Si el entorno está disponible y es seguro, ejecuta las pruebas existentes, la compilación, el análisis estático y las verificaciones de tipos correspondientes.

No instales nuevas dependencias ni modifiques configuraciones en esta etapa.

Registra los comandos ejecutados, sus códigos de salida y resultados reales.

Si no es posible realizar una verificación, indica explícitamente el motivo.

### 10. Evaluación de ejecución y despliegue

Determina:

- Cómo se ejecuta localmente.
- Cómo se compila.
- Qué requisitos tiene el entorno.
- Qué variables de entorno necesita, sin revelar sus valores.
- Qué servicios necesita.
- Cómo se despliega.
- Qué errores o bloqueos impiden su ejecución.
- Si existe una configuración de integración continua.

### 11. Evaluación de Git y GitHub

Analiza, cuando esté disponible:

- Estado actual del repositorio Git.
- Rama activa.
- Último commit.
- Cambios pendientes.
- Historial relevante.
- Ramas existentes.
- Repositorios remotos.
- Etiquetas y versiones.
- Configuración de GitHub Actions.
- Calidad del README.
- Estado de la documentación.

No realices commits, pushes, cambios de rama ni publicaciones.

### 12. Evaluación para Desarrollo Basado en Modelos

Determina qué partes del proyecto son adecuadas para:

- Diagramas de casos de uso.
- Diagramas de clases.
- Diagramas de secuencia.
- Diagramas de actividades.
- Diagramas de estados.
- Diagramas de componentes.
- Diagramas de despliegue.
- Modelos entidad-relación.
- Modelos independientes de plataforma (PIM).
- Modelos específicos de plataforma (PSM).
- Transformaciones de modelos a código (M2T).
- Transformaciones entre modelos (M2M).
- Trazabilidad entre requisitos, modelos, código y pruebas.

Identifica al menos tres funcionalidades candidatas para demostrar una transformación real de modelos a código, evitando cambios innecesarios al proyecto.

Evalúa su complejidad, utilidad académica, riesgo y facilidad de validación.

No implementes todavía los modelos definitivos ni las transformaciones.

### 13. Evaluación de automatización mediante agentes

Propón una estrategia adaptada al proyecto para los siguientes roles:

- Analista.
- Arquitecto.
- Modelador.
- Desarrollador.
- Tester.
- Simulador de usuarios.
- Refactorizador.
- Responsable de control de calidad.
- Documentador.

Identifica las herramientas, subagentes, scripts y mecanismos de automatización que podrían utilizarse.

Diferencia los roles conceptuales de los subagentes realmente soportados por el entorno.

### 14. Evaluación de cumplimiento académico

Genera una matriz que contenga:

- Requisito académico.
- Estado actual del proyecto.
- Evidencia encontrada.
- Trabajo pendiente.
- Herramienta recomendada.
- Complejidad estimada.
- Prioridad.

Determina la distancia entre el estado actual y el cumplimiento de las indicaciones del profesor.

## Restricciones obligatorias

- No modificar el código fuente.
- No alterar la interfaz visual.
- No instalar ni actualizar dependencias.
- No eliminar archivos.
- No modificar bases de datos.
- No desplegar servicios.
- No realizar commits ni pushes.
- No revelar contraseñas, tokens, claves privadas ni secretos.
- No inventar funcionalidades, pruebas, resultados, tecnologías o evidencias.
- Sustentar los hallazgos mediante rutas de archivos y referencias de código.
- Diferenciar hechos comprobados, inferencias y recomendaciones.
- Priorizar el aprovechamiento del código y las tecnologías existentes.
- Si dispones de subagentes, puedes utilizarlos en modo de solo lectura para distribuir el análisis.
- Continúa autónomamente sin solicitar confirmaciones innecesarias.
- Si existe algún bloqueo, documéntalo y continúa con las demás secciones.

## Entregable

Genera un único documento Markdown llamado `AUDITORIA_TECNICA.md` en la raíz del proyecto. Este será el único archivo que tienes autorización para crear o modificar.

El documento deberá contener:

1. Resumen ejecutivo.
2. Inventario tecnológico.
3. Estructura del proyecto.
4. Arquitectura de software.
5. Inventario funcional.
6. Actores y perfiles de usuario.
7. Modelo de datos.
8. Requisitos funcionales y no funcionales.
9. Evaluación de calidad del código.
10. Estado de pruebas.
11. Resultados de verificaciones ejecutadas.
12. Ejecución y despliegue.
13. Estado de Git y GitHub.
14. Oportunidades de desarrollo basado en modelos.
15. Candidatos para refactorización.
16. Estrategia de automatización mediante agentes.
17. Matriz de cumplimiento académico.
18. Riesgos y bloqueos.
19. Recomendaciones para el plan maestro posterior.
20. Conclusiones.

El documento debe ser suficientemente detallado y autosuficiente para que otro agente de inteligencia artificial, sin acceso directo al código fuente, pueda comprender el proyecto y diseñar una estrategia de trabajo personalizada.

Al finalizar, comprueba que no se hayan producido modificaciones no autorizadas y presenta un resumen de los hallazgos principales.

No comiences la implementación del proyecto académico. Limítate a realizar la auditoría técnica integral.
````

## P-MDD-01 · Establecimiento de la línea base V0

**Fecha** 27 de noviembre de 2026 (Ciudad de México). **Origen** mensaje del usuario en el chat de Codex «Preparar proyecto para MDD». **Ejecutor** agente principal, sin subagentes. **Resultado** [bitácora de Fase 01](BITACORA.md#ejecución-mdd-01-01).

````markdown
# FASE 01 — Establecimiento de la línea base V0

Lee AGENTS.md, AUDITORIA_TECNICA.md y docs/mdd/ESTADO_PROYECTO.md.

Actúa como ingeniero de QA y DevOps.

La fase 00 ya está completada. Continúa trabajando sobre la rama feature/desarrollo-basado-en-modelos.

Valida la versión original V0, identificada mediante el commit fc297e3c514cd2f0134bfc637f2a018aa6565f75.

Reutiliza las herramientas existentes y ejecuta:

- Pruebas web.
- Pruebas de los diez microservicios.
- Lint.
- Typecheck.
- Compilación web y de servicios.
- Validación de Docker Compose.
- Certificación de integración.
- Suites Playwright existentes.

La auditoría registró 364 pruebas aprobadas, pero debes distinguir esa evidencia histórica de las ejecuciones actuales.

Utiliza scripts/setup-integration.mjs, scripts/certify-release.mjs y las configuraciones existentes cuando corresponda.

Prepara un entorno Docker aislado con nombre, puertos, redes, volúmenes y credenciales independientes. Utiliza datos sintéticos y Mailpit.

Investiga únicamente los bloqueos previamente identificados: acceso a Docker, loopback, fixtures, variables de integración y compilación web.

No modifiques permanentemente la configuración del proyecto para ocultar errores. No utilices el stack principal para pruebas que alteren datos.

Registra comandos, códigos de salida, cantidades de pruebas, condiciones, SHA y resultados reales en docs/mdd/evidencias/v0/.

Distingue resultados aprobados, fallidos, bloqueados y no ejecutados.

Conserva esta evidencia como referencia para las posteriores pruebas de regresión.

Actualiza la bitácora, el registro de prompts, la matriz de cumplimiento y el estado del proyecto.

Optimiza el consumo de tokens. No repitas la auditoría ni utilices subagentes innecesariamente.

No realices push ni merge.

Ejecuta exclusivamente la fase 01. No avances a la fase 02.
````

## P-MDD-02 · Modelado funcional, estructural y arquitectónico

**Fecha** 27 de noviembre de 2026 (Ciudad de México). **Origen** instrucción del usuario en Codex. **Ejecutor** agente principal, sin subagentes. **Resultado** [ejecución MDD-02-01](BITACORA.md#ejecución-mdd-02-01) y [catálogo de modelos](../../models/uml/README.md).

````markdown
# FASE 02 — Modelado funcional, estructural y arquitectónico del sistema

## Contexto

Las fases 00 y 01 fueron ejecutadas en otra computadora. El proyecto se transfirió mediante GitHub a esta nueva computadora, donde ya se encuentra funcionando mediante Docker Desktop.

Lee los siguientes archivos:

- AGENTS.md
- AUDITORIA_TECNICA.md
- docs/mdd/PLAN_MAESTRO.md
- docs/mdd/ESTADO_PROYECTO.md
- docs/mdd/BITACORA.md
- docs/mdd/MATRIZ_TRAZABILIDAD.md
- docs/mdd/MATRIZ_CUMPLIMIENTO.md
- docs/arquitectura.md
- docs/Proyecto_Universitario_Tienda_Departamental_Final.docx

Verifica el estado actual de Git, la rama activa y la disponibilidad de los entregables de las fases anteriores.

Conserva la rama main como referencia y utiliza una rama de trabajo independiente para esta fase, según las instrucciones persistentes del proyecto.

No repitas las fases 00 y 01. Si detectas algún criterio pendiente, documéntalo sin declarar que fue satisfecho.

## Objetivo

Actúa como analista de sistemas, arquitecto de software y especialista en modelado UML y Desarrollo Basado en Modelos.

Elabora los modelos funcionales, estructurales, arquitectónicos y de comportamiento de la plataforma departamental existente.

Estos modelos servirán como fundamento para las posteriores transformaciones M2M y M2T.

## 1. Reutilización de modelos existentes

Analiza los diagramas y modelos previamente elaborados en la documentación universitaria.

Reutiliza aquellos que sean correctos y estén actualizados.

No generes modelos redundantes ni repitas la auditoría técnica completa.

Contrasta los modelos con los archivos relevantes de la implementación real.

## 2. Modelado funcional

Genera:

- Diagrama de contexto del sistema.
- Diagrama general de casos de uso.
- Diagramas específicos de casos de uso para los procesos principales.
- Especificaciones de casos de uso relevantes.
- Matriz de actores, roles y permisos.

Considera los siguientes actores y perfiles:

- Visitante.
- Cliente pendiente de verificación.
- Cliente autenticado.
- Administrador.
- Empleado.
- Cajero.
- Encargado de inventario.
- Preparador de pedidos.
- Repartidor.
- Servicios internos.

Diferencia los roles reales de autorización de los perfiles operativos.

## 3. Modelado estructural

Genera diagramas de clases de los dominios relevantes:

- Autenticación y usuarios.
- Catálogo.
- Inventario.
- Precios y promociones.
- Pedidos.
- Logística.
- CRM.
- Notificaciones.
- Analítica.
- Tiempo real.

Prioriza las entidades, objetos de dominio, responsabilidades, relaciones y restricciones relevantes.

Genera los modelos entidad-relación de las nueve bases de datos PostgreSQL.

No inventes relaciones ni llaves foráneas entre bases de datos independientes.

No es necesario representar exhaustivamente cada clase técnica, controlador o utilidad del proyecto.

## 4. Modelado de comportamiento

Genera diagramas de secuencia para:

- Compra en línea.
- Venta física.
- Reserva y actualización de inventario.
- Preparación y despacho de pedidos.
- Seguimiento y entrega.
- Comunicación Inventory → RabbitMQ → Realtime.

Genera diagramas de actividades para los procesos seleccionados.

Genera una máquina de estados detallada de Pick & Pack, considerando los estados, transiciones, restricciones y permisos comprobados en la implementación.

## 5. Modelado arquitectónico

Genera:

- Diagrama de componentes.
- Diagrama de despliegue.
- Diagrama de comunicación entre microservicios.
- Diagrama de arquitectura orientada a eventos.
- Mapa de productores y consumidores de eventos relevantes.

Representa correctamente:

- Next.js.
- NestJS.
- Los diez microservicios.
- Las nueve bases PostgreSQL.
- Redis.
- RabbitMQ.
- Kong.
- Socket.IO.
- Docker Compose.
- Mailpit.

Distingue comunicación síncrona mediante HTTP y comunicación asíncrona mediante eventos.

## 6. Modelos prioritarios para las siguientes fases

Presta especial atención a los tres pilotos seleccionados:

### M-01 — Pick & Pack

Modela estados, transiciones, actores, permisos, restricciones y guardias.

### M-03 — Inventory

Modela existencias, reservas, disponibilidad, puntos de reorden, restricciones e invariantes.

### M-05 — Inventory → RabbitMQ → Realtime

Modela productores, consumidores, eventos, contratos, bindings y relaciones arquitectónicas relevantes.

Estos tres modelos deben tener suficiente precisión para servir posteriormente como fundamento de los modelos PIM y PSM.

Todavía no implementes las transformaciones ni los generadores de código.

## 7. Formatos y organización

Crea una estructura organizada dentro de:

- models/uml/contexto/
- models/uml/casos-de-uso/
- models/uml/clases/
- models/uml/secuencia/
- models/uml/actividades/
- models/uml/estados/
- models/uml/componentes/
- models/uml/despliegue/
- models/uml/datos/
- models/uml/eventos/

Adapta esta estructura si existen convenciones más apropiadas.

Utiliza Mermaid para diagramas compatibles y PlantUML cuando sea necesario para representar correctamente la semántica UML.

Conserva los archivos fuente editables.

Genera versiones renderizadas en SVG o PNG cuando las herramientas disponibles lo permitan.

Verifica la sintaxis y legibilidad de los diagramas. No declares que fueron renderizados si no ejecutaste dicha operación.

## 8. Trazabilidad

Reutiliza los identificadores RF-01 a RF-17, RNF y reglas de negocio existentes en AUDITORIA_TECNICA.md.

Asigna identificadores únicos a los modelos.

Relaciona cada modelo con:

- Requisitos.
- Actores.
- Reglas de negocio.
- Microservicios.
- Archivos de implementación.
- Casos de prueba existentes, cuando corresponda.

Actualiza docs/mdd/MATRIZ_TRAZABILIDAD.md.

Diferencia los elementos comprobados mediante código de aquellos inferidos o propuestos.

## 9. Documentación

Genera:

- models/uml/README.md
- docs/mdd/MODELADO_UML.md

Explica:

- Propósito de cada modelo.
- Alcance.
- Elementos representados.
- Fuente de información.
- Relación con el software existente.
- Relación con las siguientes fases MDD.
- Limitaciones identificadas.

Actualiza:

- ESTADO_PROYECTO.md
- BITACORA.md
- PROMPTS.md
- MATRIZ_TRAZABILIDAD.md
- MATRIZ_CUMPLIMIENTO.md
- DECISIONES.md, cuando corresponda.

Registra este prompt como evidencia real del proceso de desarrollo mediante IA.

## 10. Restricciones

- No modificar el código funcional.
- No modificar la interfaz visual.
- No alterar bases de datos.
- No modificar los contenedores existentes.
- No repetir las pruebas completas de la fase 01.
- No instalar dependencias innecesarias.
- No implementar nuevas funcionalidades.
- No implementar todavía metamodelos ejecutables ni transformaciones M2M o M2T.
- No inventar diagramas, entidades, relaciones o evidencias.
- No realizar push ni merge.
- No repetir la auditoría técnica.
- No utilizar subagentes innecesariamente.
- Optimizar el consumo de tokens.
- Priorizar calidad y precisión sobre cantidad de diagramas.

## 11. Criterios de aceptación

La fase se considerará completada cuando:

- Existan modelos funcionales, estructurales, arquitectónicos y de comportamiento.
- Los diagramas sean editables y versionables.
- Los modelos representen correctamente la implementación existente.
- Los tres pilotos MDD estén suficientemente modelados.
- Exista trazabilidad entre requisitos, modelos y código.
- Se hayan validado los formatos de los diagramas.
- La documentación y el estado del proyecto estén actualizados.
- El código funcional permanezca intacto.

## 12. Entrega

Al finalizar, presenta:

- Cantidad de diagramas creados y reutilizados.
- Modelos organizados por categoría.
- Archivos creados y modificados.
- Resultados de validación.
- Estado de trazabilidad.
- Limitaciones.
- Estado de Git.
- Confirmación de que el código funcional permanece intacto.
- Estado de preparación para la fase 03.

Ejecuta exclusivamente la fase 02.

No avances a la fase 03 hasta recibir instrucciones.
````

## P-MDD-03 · Diseño de la infraestructura MDD

**Fecha** 28 de noviembre de 2026, Ciudad de México. **Origen** mensaje del usuario en este chat de Codex. **Ejecutor** agente principal, sin subagentes. Se conserva el texto completo, con los escapes de presentación Markdown normalizados. [Ejecución MDD-03-01](BITACORA.md#ejecución-mdd-03-01) · [Especificación](ARQUITECTURA_MDD.md)

````markdown
# FASE 03 — Diseño de la infraestructura de Desarrollo Basado en Modelos

## 1. Contexto

Las fases 00, 01 y 02 del proyecto académico ya fueron realizadas.

La fase 02 produjo 41 diagramas editables y sus correspondientes SVG, incluyendo modelos funcionales, estructurales, arquitectónicos y de comportamiento.

Los tres pilotos seleccionados cuentan con fichas técnicas que servirán como fundamento para el diseño de modelos PIM y PSM.

Lee:

- AGENTS.md
- AUDITORIA_TECNICA.md
- docs/mdd/PLAN_MAESTRO.md
- docs/mdd/ESTADO_PROYECTO.md
- docs/mdd/MODELADO_UML.md
- docs/mdd/MATRIZ_TRAZABILIDAD.md
- docs/mdd/MATRIZ_CUMPLIMIENTO.md
- models/uml/README.md
- Las fichas de los pilotos M-01, M-03 y M-05.

Inspecciona exclusivamente los modelos y archivos de código necesarios para tomar decisiones arquitectónicas.

No repitas la auditoría técnica ni el modelado UML.

## 2. Protección del trabajo existente

Verifica el estado actual de Git.

La fase anterior quedó en la rama feature/mdd-fase-02-modelado con modificaciones locales sin commit.

Conserva íntegramente sus entregables y cualquier cambio ajeno del usuario.

Establece un punto de control mediante un commit local de la fase 02 si puedes identificar con certeza sus archivos y verificar que no contienen secretos ni datos sensibles.

Si existen cambios ajenos mezclados, no los incluyas.

Continúa en una rama que conserve todos los entregables de las fases anteriores.

No realices push ni merge a main.

## 3. Rol y objetivo

Actúa como arquitecto sénior especializado en:

- Model-Driven Development (MDD).
- Model-Driven Engineering (MDE).
- Model-Driven Architecture (MDA).
- Metamodelado.
- Transformaciones M2M.
- Transformaciones M2T.
- Generación determinista de código.
- TypeScript y NestJS.
- Microservicios.
- Arquitecturas orientadas a eventos.

Diseña una infraestructura técnica ligera, formal, reproducible y mantenible para establecer la cadena:

Requisito → PIM → M2M → PSM → M2T → Código TypeScript → Microservicio → Pruebas → Evidencias.

Tu objetivo es entregar una especificación suficientemente precisa para que otro modelo pueda implementar la infraestructura en la fase 04 sin repetir el análisis ni tomar nuevamente las decisiones arquitectónicas.

## 4. Alcance obligatorio

Limita la infraestructura MDD a los tres pilotos seleccionados:

- M-01: Pick & Pack de Logistics, relacionado con RF-14.
- M-03: restricciones y predicados de Inventory, relacionado con RF-10.
- M-05: comunicación Inventory → RabbitMQ → Realtime, relacionado con RF-13.

No propongas transformar los diez microservicios completos.

No agregues funcionalidades comerciales innecesarias.

## 5. Selección tecnológica

Evalúa las tecnologías existentes:

- Node.js.
- TypeScript.
- JSON.
- Zod.
- npm.
- Vitest.
- NestJS.

Selecciona la combinación más sencilla que permita implementar:

- Metamodelos.
- Validación formal.
- Modelos PIM.
- Modelos PSM.
- Transformaciones M2M.
- Transformaciones M2T.
- Generación reproducible.
- Trazabilidad.
- Pruebas automatizadas.

Prioriza las dependencias existentes.

Evita introducir Eclipse EMF, ATL, Acceleo, motores complejos de plantillas u otros frameworks externos salvo que exista una necesidad académica o técnica demostrable.

Justifica la selección y sus limitaciones frente a otras alternativas.

No presentes JSON por sí solo como un metamodelo formal: especifica los esquemas, restricciones semánticas y mecanismos de validación necesarios.

## 6. Diseño de metamodelos

Define los metamodelos necesarios para los tres pilotos.

Especifica para cada uno:

- Propósito.
- Entidades.
- Atributos.
- Tipos.
- Cardinalidades.
- Relaciones.
- Restricciones.
- Invariantes.
- Identificadores.
- Reglas de validación sintáctica.
- Reglas de validación semántica.
- Estrategia de versionado.
- Ejemplos válidos e inválidos.

Diferencia claramente:

- Metamodelo.
- Modelo.
- Instancia.
- Artefacto generado.

Determina qué elementos pueden compartir una estructura común y cuáles necesitan metamodelos especializados.

Evita crear abstracciones innecesarias.

## 7. Diseño de modelos PIM

Define la estructura de modelos independientes de plataforma para cada piloto.

### M-01 — Pick & Pack

Utiliza los modelos UML y la ficha técnica de Logistics.

Representa:

- Estados reales.
- Transiciones.
- Actores.
- Permisos.
- Guardias.
- Precondiciones.
- Restricciones.
- Estados terminales.
- Resultados esperados.

No introduzcas dependencias específicas de NestJS en el PIM.

### M-03 — Inventory

Representa:

- Existencias.
- Reservas.
- Disponibilidad.
- Punto de reorden.
- Restricciones de cantidades.
- No negatividad.
- Invariantes.
- Predicados.
- Condiciones de frontera.

Conserva las reglas reales del dominio.

### M-05 — Comunicación mediante eventos

Representa:

- Componentes productores.
- Componentes consumidores.
- Eventos.
- Versiones.
- Contratos.
- Relaciones.
- Requisitos de entrega y procesamiento.

Mantén el modelo PIM independiente de los detalles específicos de configuración de RabbitMQ.

## 8. Diseño de modelos PSM

Define cómo se adaptará cada modelo PIM a las tecnologías reales del proyecto.

### Logistics

Especifica cómo representar:

- Estados TypeScript.
- Tablas de transición.
- Guardias.
- Políticas de autorización.
- Contratos y tipos existentes.
- Integración con NestJS.

### Inventory

Especifica cómo representar:

- Tipos TypeScript.
- Predicados puros.
- Funciones de cálculo.
- Validaciones.
- Compatibilidad con los DTO y tipos existentes.
- Equivalencia con las restricciones SQL.

### Inventory y Realtime

Especifica cómo representar:

- Exchanges.
- Routing keys.
- Colas.
- Bindings.
- Durabilidad.
- Reintentos.
- DLQ.
- Contratos de eventos.
- Constantes TypeScript.

Conserva la independencia de compilación y despliegue de los microservicios.

No propongas dependencias entre servicios que contradigan la arquitectura actual.

## 9. Diseño de transformaciones M2M

Especifica reglas concretas de transformación PIM → PSM.

Para cada transformación define:

- Modelo de entrada.
- Esquema de entrada.
- Validaciones.
- Reglas de mapeo.
- Modelo de salida.
- Esquema de salida.
- Restricciones semánticas.
- Manejo de errores.
- Preservación de identificadores.
- Ejemplo completo de entrada y salida.

La transformación debe producir un PSM independiente, verificable y reproducible.

Evita limitarte a copiar el PIM con otro nombre.

Demuestra mediante ejemplos de diseño cómo los conceptos independientes de plataforma se adaptan a TypeScript, NestJS o RabbitMQ.

## 10. Diseño de transformaciones M2T

Especifica cómo convertir los PSM en código TypeScript real.

Determina:

- Archivos que serán generados.
- Ubicación de los archivos.
- Responsabilidad de cada artefacto.
- Formato de salida.
- Estrategia de plantillas o generación.
- Reglas de ordenamiento.
- Manejo de valores inválidos.
- Encabezados de código generado.
- Prevención de modificaciones manuales.
- Detección de artefactos desactualizados.

Los artefactos deberán utilizarse posteriormente en el flujo real de los microservicios.

No generes código meramente demostrativo que no tenga una integración funcional prevista.

Especifica cómo garantizar que dos generaciones con las mismas entradas produzcan archivos idénticos.

Evita timestamps, UUID aleatorios u otros elementos no deterministas en los archivos generados.

## 11. Diseño de estructura del repositorio

Propón una organización compatible con el proyecto, considerando:

- models/metamodels/
- models/pim/
- models/psm/
- models/transformations/
- models/uml/
- scripts/mdd/
- tests/mdd/
- Directorios de código generado dentro de los microservicios correspondientes.

Define rutas y nombres concretos de archivos.

Identifica cuáles serán:

- Fuentes editables.
- Configuraciones.
- Esquemas.
- Transformadores.
- Modelos generados.
- Código generado.
- Pruebas.
- Evidencias.

Establece qué artefactos deben versionarse en Git y cuáles deben regenerarse.

Evita duplicaciones y dependencias innecesarias.

## 12. Diseño de comandos

Especifica los siguientes comandos o equivalentes compatibles con npm:

- npm run mdd:validate
- npm run mdd:transform
- npm run mdd:generate
- npm run mdd:check
- npm run mdd:test

Para cada comando documenta:

- Objetivo.
- Entradas.
- Salidas.
- Archivos involucrados.
- Dependencias.
- Orden de ejecución.
- Comportamiento esperado.
- Códigos de salida.
- Tratamiento de errores.

Define cómo comprobar la generación determinista y detectar diferencias entre los modelos y los artefactos versionados.

## 13. Estrategia de integración funcional

Identifica los puntos exactos donde deberá integrarse el código generado durante las fases 05, 06 y 07.

Inspecciona únicamente los archivos relevantes de:

- services/logistics-service/
- services/inventory-service/
- services/realtime-service/

Identifica funciones, clases, políticas, tipos y contratos concretos que consumirán los artefactos generados.

Conserva:

- Contratos HTTP.
- Mensajes de error.
- Autorización.
- Eventos.
- SQL.
- Transacciones.
- Bloqueos.
- Auditoría.
- Interfaz visual.
- Comportamiento funcional.

Define estrategias de reversión para cada piloto.

No modifiques todavía estos puntos de integración.

## 14. Estrategia de testing

Diseña pruebas para verificar:

- Modelos válidos.
- Modelos inválidos.
- Restricciones semánticas.
- Transformaciones M2M.
- Transformaciones M2T.
- Determinismo.
- Trazabilidad.
- Compatibilidad de tipos.
- Artefactos desactualizados.
- Integración real del código generado.
- Equivalencia del comportamiento original.

Define pruebas de mutación controlada de modelos que demuestren que modificar una regla produce un cambio verificable en el código generado y en su comportamiento.

Estas mutaciones deberán realizarse en entornos temporales y no alterar las reglas comerciales definitivas.

Utiliza preferentemente Vitest y las herramientas de pruebas existentes.

## 15. Tratamiento de pendientes anteriores

Considera expresamente:

### Incidencia HTTP 409 de Pick & Pack

La fase 01 registró una incidencia HTTP 409 que continúa abierta.

No la ignores ni la declares resuelta.

Determina qué información disponible debe considerarse para diseñar M-01.

Define como requisito previo a la integración de la fase 05 investigar y caracterizar esta incidencia, distinguiendo un conflicto esperado de negocio, un problema de fixtures o un defecto real.

No corrijas todavía el código funcional.

### RNF-09

Define una propuesta de objetivos cuantitativos verificables y una metodología de medición.

Diferencia valores propuestos, valores históricos y mediciones realmente comprobadas.

No inventes métricas ni establezcas umbrales arbitrarios como si hubieran sido aprobados.

### RNF-10

Define cómo se verificará la equivalencia del comportamiento y apariencia entre V0, V1 y V2.

Establece qué pruebas, contratos, estados, eventos y evidencias deberán compararse.

La ejecución de estas verificaciones corresponde a las fases posteriores.

## 16. Trazabilidad

Define una estrategia reproducible para relacionar:

- Requisito.
- Regla de negocio.
- Modelo UML.
- Metamodelo.
- PIM.
- Transformación M2M.
- PSM.
- Transformación M2T.
- Artefacto generado.
- Archivo consumidor.
- Caso de prueba.
- Evidencia.

Conserva los identificadores ya establecidos.

Evita crear sistemas paralelos de trazabilidad innecesarios.

Actualiza la matriz existente diferenciando relaciones actuales de integraciones futuras.

## 17. Entregables

Genera como documento principal:

docs/mdd/ARQUITECTURA_MDD.md

Debe incluir:

1. Resumen ejecutivo.
2. Alcance.
3. Decisiones tecnológicas.
4. Arquitectura general MDD.
5. Diseño de metamodelos.
6. Diseño de modelos PIM.
7. Diseño de modelos PSM.
8. Reglas de transformación M2M.
9. Reglas de transformación M2T.
10. Estructura de archivos.
11. Especificación de comandos.
12. Puntos de integración.
13. Estrategia de testing.
14. Trazabilidad.
15. Riesgos y pendientes.
16. Criterios de aceptación.
17. Instrucciones precisas para implementar la fase 04.

Puedes crear ejemplos de diseño y esquemas ilustrativos en archivos adicionales cuando aporten claridad.

No implementes todavía los generadores definitivos.

Actualiza:

- ESTADO_PROYECTO.md
- BITACORA.md
- PROMPTS.md
- DECISIONES.md
- MATRIZ_TRAZABILIDAD.md
- MATRIZ_CUMPLIMIENTO.md

Registra este prompt y las decisiones arquitectónicas realmente tomadas.

## 18. Optimización del consumo de tokens

- No repitas la auditoría completa.
- No vuelvas a analizar los diez microservicios.
- Reutiliza los 41 diagramas existentes y las fichas de los tres pilotos.
- Inspecciona únicamente archivos relevantes.
- No utilices subagentes salvo necesidad técnica demostrada.
- No ejecutes suites completas.
- No levantes nuevos contenedores.
- No generes documentación duplicada.
- Guarda las decisiones detalladas en los archivos del repositorio.
- Mantén concisa la respuesta final.

## 19. Restricciones

- No modificar el código funcional.
- No implementar todavía los generadores M2M o M2T definitivos.
- No modificar la interfaz.
- No alterar bases de datos.
- No cambiar dependencias.
- No modificar contenedores.
- No alterar reglas de negocio.
- No inventar resultados.
- No realizar push ni merge a main.
- No comenzar la fase 04.

## 20. Criterios de aceptación

La fase estará completada cuando exista una especificación técnica suficientemente precisa para que GPT-6.2 Sol pueda implementar la infraestructura MDD durante la fase 04 sin repetir el análisis arquitectónico.

Deben quedar definidos:

- Metamodelos.
- Esquemas.
- Modelos PIM y PSM.
- Reglas M2M y M2T.
- Archivos previstos.
- Comandos.
- Integraciones.
- Pruebas.
- Trazabilidad.
- Riesgos.
- Criterios de aceptación.

Al finalizar, presenta un resumen de las decisiones, archivos creados, estado de Git, pendientes y preparación para la fase 04.

Ejecuta exclusivamente la fase 03.
````

## P-MDD-04 · Implementación de la infraestructura MDD

**Fecha** 28 de noviembre de 2026, Ciudad de México. **Ejecutor** agente principal de Codex.

````markdown
# FASE 04 — Implementación de la infraestructura MDD y generadores M2M/M2T

## 1. Contexto

Las fases 00, 01, 02 y 03 ya fueron realizadas.

La fase 02 produjo 41 diagramas editables y sus correspondientes SVG.

La fase 03 definió la arquitectura técnica para implementar los tres pilotos de Desarrollo Basado en Modelos.

Los puntos de control existentes son:

- 7d772a9: fase 02.
- 0ba49d9: fase 03.

La última rama reportada es feature/mdd-fase-03-arquitectura, con árbol limpio.

Lee obligatoriamente:

- AGENTS.md.
- docs/mdd/ESTADO_PROYECTO.md.
- docs/mdd/ARQUITECTURA_MDD.md.
- docs/mdd/PLAN_MAESTRO.md.
- docs/mdd/DECISIONES.md.
- docs/mdd/MATRIZ_TRAZABILIDAD.md.
- Los seis ejemplos JSON definidos en la fase 03.

Utiliza ARQUITECTURA_MDD.md como especificación técnica principal.

No repitas el análisis arquitectónico realizado por Astra.

## 2. Protección del trabajo existente

Verifica el estado real de Git y la disponibilidad de los commits anteriores.

Crea una rama local denominada feature/mdd-fase-04-generadores, o equivalente no conflictivo, que conserve todos los entregables previos.

No sobrescribas modificaciones del usuario.

No realices push ni merge a main.

## 3. Objetivo

Actúa como ingeniero especializado en TypeScript, metamodelado y transformaciones de modelos.

Implementa la infraestructura MDD diseñada en la fase 03 utilizando preferentemente las tecnologías existentes:

- Node.js.
- TypeScript.
- Zod.
- JSON.
- npm.
- Vitest.

Establece una cadena funcional y reproducible:

PIM → Validación → M2M → PSM → Validación → M2T → Código TypeScript generado.

Implementa el diseño existente sin introducir modificaciones arquitectónicas innecesarias.

Si detectas una contradicción técnica en la especificación, documenta el problema y aplica únicamente la adaptación mínima necesaria.

## 4. Metamodelos y validadores

Implementa los metamodelos y esquemas definidos en ARQUITECTURA_MDD.md.

Incluye los correspondientes a:

- M-01: Pick & Pack.
- M-03: Inventory.
- M-05: Inventory → RabbitMQ → Realtime.

Implementa validaciones sintácticas y semánticas.

Comprueba, según corresponda:

- Tipos de datos.
- Campos obligatorios.
- Identificadores únicos.
- Referencias válidas.
- Cardinalidades.
- Estados y transiciones.
- Restricciones.
- Invariantes.
- Versiones de modelos.
- Compatibilidad entre elementos.
- Trazabilidad.

Los modelos inválidos deben rechazarse mediante errores claros, sin generar artefactos inconsistentes.

No introduzcas abstracciones que no estén justificadas por los tres pilotos.

## 5. Modelos PIM y PSM

Implementa los formatos y archivos de modelos definidos en la fase 03.

Reutiliza los seis ejemplos JSON ya verificados.

Distingue claramente:

- Modelos PIM editables.
- Esquemas y metamodelos.
- Modelos PSM generados.
- Artefactos TypeScript generados.

Respeta los identificadores y reglas definidos previamente.

Los PSM deben contener adaptaciones específicas de plataforma, no ser simples copias de los PIM.

## 6. Transformaciones M2M

Implementa las transformaciones PIM → PSM para los tres pilotos.

Cada transformación deberá:

- Recibir un PIM válido.
- Aplicar las reglas de mapeo establecidas.
- Generar un PSM independiente.
- Validar el PSM resultante.
- Conservar los identificadores de trazabilidad.
- Rechazar entradas incompatibles.
- Producir resultados deterministas.

Implementa las reglas de transformación definidas en ARQUITECTURA_MDD.md.

Evita implementar reglas comerciales duplicadas fuera de los modelos cuando deban proceder del modelo.

## 7. Transformaciones M2T

Implementa los generadores de código TypeScript previstos en la arquitectura.

Genera los cuatro módulos establecidos:

1. Política de transición de Logistics.
2. Cálculos y límites de Inventory.
3. Contrato de publicación de Inventory.
4. Binding de Realtime.

Respeta los nombres, rutas, interfaces y responsabilidades especificados en ARQUITECTURA_MDD.md.

Los archivos generados deberán incluir:

- Identificación de su origen.
- Referencia al modelo correspondiente.
- Advertencia de código generado.
- Identificadores de trazabilidad cuando corresponda.

No utilices timestamps, UUID aleatorios ni información dependiente de la máquina en los artefactos generados.

Garantiza la compatibilidad con Windows, macOS y Linux, evitando rutas absolutas y dependencias específicas del sistema operativo.

Mantén la independencia de compilación y despliegue de los microservicios.

## 8. Comandos npm

Implementa los cinco comandos establecidos:

- npm run mdd:validate
- npm run mdd:transform
- npm run mdd:generate
- npm run mdd:check
- npm run mdd:test

Respeta la semántica concreta definida en ARQUITECTURA_MDD.md.

Los comandos deben permitir validar modelos, transformar PIM a PSM, generar TypeScript, detectar artefactos desactualizados y ejecutar las pruebas MDD.

Utiliza códigos de salida adecuados.

El comando de comprobación debe detectar diferencias sin sobrescribir silenciosamente los artefactos existentes.

Restringe las escrituras del generador a los directorios y archivos autorizados.

No modifiques los scripts npm existentes salvo para incorporar los comandos necesarios.

## 9. Pruebas automatizadas

Implementa y ejecuta pruebas mediante Vitest para comprobar:

### Validación

- Aceptación de modelos válidos.
- Rechazo de modelos inválidos.
- Campos obligatorios.
- Referencias inexistentes.
- Identificadores duplicados.
- Restricciones semánticas.

### Transformación M2M

- Generación correcta de PSM.
- Aplicación de las reglas de mapeo.
- Preservación de identificadores.
- Rechazo de entradas incompatibles.

### Transformación M2T

- Generación de los cuatro módulos previstos.
- Sintaxis TypeScript válida.
- Correspondencia entre modelos y artefactos.
- Compatibilidad de tipos.

### Determinismo

- Dos generaciones consecutivas con las mismas entradas producen resultados idénticos.
- La generación no depende de rutas absolutas, timestamps ni datos aleatorios.

### Detección de deriva

- Detectar artefactos generados desactualizados.
- Detectar modificaciones manuales.
- Detectar diferencias entre PIM, PSM y código generado.

### Mutación controlada

Modifica temporalmente modelos de prueba para comprobar que cambios semánticos producen diferencias verificables en sus correspondientes artefactos generados.

Utiliza copias temporales o fixtures aislados.

No alteres las reglas comerciales definitivas.

## 10. Verificaciones

Ejecuta realmente los cinco comandos MDD.

Comprueba:

- Validez de los modelos.
- Generación de los PSM.
- Generación de los cuatro módulos TypeScript.
- Determinismo.
- Detección de deriva.
- Pruebas automatizadas.
- Lint y typecheck de los archivos afectados.
- Compatibilidad de compilación con los paquetes correspondientes.

No ejecutes innecesariamente las suites completas de los diez microservicios.

No levantes nuevos contenedores para verificar operaciones que pueden comprobarse mediante pruebas locales.

Registra comandos, códigos de salida y resultados reales.

## 11. Límites de la fase

En esta fase debes implementar la infraestructura generadora, pero todavía NO integrar sus artefactos en la lógica funcional de los microservicios.

Puedes generar los módulos TypeScript en las ubicaciones previstas y verificar su compilación aislada.

No reemplaces aún las políticas o cálculos originales ni introduzcas cambios en los puntos de publicación y consumo de eventos.

Las integraciones corresponden a:

- Fase 05: Logistics.
- Fase 06: Inventory.
- Fase 07: RabbitMQ y Realtime.

No modifiques:

- Interfaz visual.
- Contratos HTTP.
- Reglas comerciales.
- Autorización.
- SQL.
- Migraciones.
- Bases de datos.
- Configuraciones de Docker.
- Topología RabbitMQ.
- Comportamiento funcional existente.

## 12. Pendientes anteriores

Conserva documentada la incidencia HTTP 409 de Pick & Pack.

Su investigación y caracterización deberá realizarse antes de integrar M-01 en la fase 05.

No intentes corregirla dentro de esta fase.

Mantén pendientes los objetivos cuantitativos RNF-09 sujetos a aprobación y medición.

No declares verificada la equivalencia RNF-10 entre versiones.

## 13. Documentación y trazabilidad

Documenta la infraestructura implementada en:

docs/mdd/INFRAESTRUCTURA_MDD.md

Incluye:

- Arquitectura implementada.
- Metamodelos.
- Esquemas.
- Modelos PIM.
- Modelos PSM.
- Transformadores M2M.
- Generadores M2T.
- Archivos generados.
- Comandos npm.
- Instrucciones de reproducción.
- Resultados de pruebas.
- Evidencias de determinismo.
- Evidencias de detección de deriva.
- Limitaciones.
- Instrucciones para integrar cada piloto.

Actualiza:

- docs/mdd/ESTADO_PROYECTO.md.
- docs/mdd/BITACORA.md.
- docs/mdd/PROMPTS.md.
- docs/mdd/DECISIONES.md.
- docs/mdd/MATRIZ_TRAZABILIDAD.md.
- docs/mdd/MATRIZ_CUMPLIMIENTO.md.

Registra este prompt y las decisiones realmente tomadas.

Diferencia los artefactos generados y verificados de aquellos todavía no integrados en el software funcional.

## 14. Optimización del consumo de tokens

- No repitas la auditoría.
- No rediseñes la arquitectura definida por Astra.
- No vuelvas a analizar los 41 diagramas completos.
- Inspecciona únicamente archivos relevantes.
- Reutiliza los seis ejemplos JSON.
- Utiliza las dependencias existentes.
- No utilices subagentes innecesariamente.
- Ejecuta pruebas específicas.
- Guarda logs extensos en archivos.
- No amplíes el alcance.
- No generes documentación redundante.

## 15. Criterios de aceptación

La fase se considerará completada únicamente cuando:

1. Los metamodelos y validadores estén implementados.
2. Los modelos PIM sean válidos.
3. Los PSM se generen mediante M2M.
4. Los cuatro módulos TypeScript se generen mediante M2T.
5. Los cinco comandos npm funcionen según su especificación.
6. Las pruebas MDD obligatorias estén aprobadas.
7. El determinismo esté comprobado.
8. La detección de deriva esté comprobada.
9. Los artefactos sean compatibles con TypeScript.
10. La trazabilidad esté actualizada.
11. El comportamiento funcional original permanezca intacto.
12. La documentación permita continuar con la fase 05.

Si existe un bloqueo, registra su causa y no declares satisfecho el criterio correspondiente.

## 16. Entrega

Al finalizar, presenta un resumen que incluya:

- Metamodelos implementados.
- Modelos PIM y PSM.
- Transformadores implementados.
- Archivos TypeScript generados.
- Comandos npm disponibles.
- Número de pruebas ejecutadas y aprobadas.
- Resultados de determinismo.
- Resultados de detección de deriva.
- Archivos creados y modificados.
- Estado de Git.
- Pendientes.
- Preparación para la fase 05.

Crea un commit local de la fase cuando sus criterios estén satisfechos y puedas identificar con certeza los cambios correspondientes.

No incluyas modificaciones ajenas ni secretos.

No realices push ni merge.

Ejecuta exclusivamente la fase 04.

No avances a la fase 05 sin autorización.
````

## P-MDD-05 · Integración del piloto Pick & Pack

**Fecha** 28 de noviembre de 2026, Ciudad de México. **Ejecutor** agente principal de Codex.

````markdown
# FASE 05 — Implementación e integración del piloto MDD funcional: Pick & Pack

## 1. Contexto

Las fases 00 a 04 ya fueron realizadas.

La fase 04 implementó correctamente la infraestructura MDD, con:

- Tres metamodelos y validadores Zod.
- Tres PIM editables.
- Tres PSM generados.
- Tres transformadores M2M.
- Tres emisores M2T.
- Cuatro módulos TypeScript generados.
- Cinco comandos npm funcionales.
- 89 pruebas MDD aprobadas.
- Determinismo, detección de deriva y mutaciones comprobados.

El último commit reportado es \`8e31fdc\`, en la rama \`feature/mdd-fase-04-generadores\`, con árbol limpio.

Lee:

- AGENTS.md.
- docs/mdd/ESTADO_PROYECTO.md.
- docs/mdd/ARQUITECTURA_MDD.md.
- docs/mdd/INFRAESTRUCTURA_MDD.md.
- docs/mdd/MATRIZ_TRAZABILIDAD.md.
- La ficha técnica del piloto M-01.
- Las evidencias relacionadas con Pick & Pack de la fase 01.

No repitas la auditoría, el modelado UML ni el diseño de la infraestructura.

## 2. Protección del proyecto

Verifica el estado real del repositorio.

Crea una rama local \`feature/mdd-fase-05-pick-pack\`, o equivalente no conflictivo, a partir de la revisión que contiene la fase 04.

Conserva los commits y entregables anteriores.

No realices push ni merge a main.

No sobrescribas modificaciones ajenas.

## 3. Objetivo

Actúa como ingeniero sénior especializado en Desarrollo Basado en Modelos, NestJS, TypeScript, máquinas de estados y testing.

Implementa exclusivamente el piloto:

- M-01: Pick & Pack.
- Requisito: RF-14.
- Microservicio: logistics-service.

Integra el código generado por la infraestructura MDD dentro del flujo real de preparación, despacho y entrega de pedidos.

Demuestra la cadena:

RF-14 → Modelo UML → PIM → M2M → PSM → M2T → Política TypeScript generada → Servicio Logistics → Pruebas.

## 4. Investigación obligatoria del HTTP 409

Antes de modificar cualquier lógica funcional, investiga la incidencia HTTP 409 registrada en las pruebas adicionales de la fase 01.

Localiza:

- Caso de prueba afectado.
- Endpoint.
- Petición realizada.
- Estado inicial del envío.
- Actor utilizado.
- Permisos.
- Dirección.
- Asignación de repartidor.
- Datos y fixtures.
- Respuesta HTTP.
- Código de error de dominio.
- Logs disponibles.
- Guardias y restricciones involucradas.

Reproduce el escenario utilizando un entorno Docker Compose aislado y datos sintéticos.

No ejecutes pruebas destructivas sobre los contenedores principales.

Contrasta el resultado con el código, contratos, reglas de negocio y modelos existentes.

Determina si corresponde a:

A. Conflicto esperado y legítimo de negocio.

B. Error en la preparación de fixtures o en la prueba.

C. Defecto funcional preexistente.

D. Problema del entorno.

E. Incidencia no reproducible o insuficientemente caracterizada.

Cuando sea necesario, compara contra V0 mediante una copia aislada de la revisión original.

Si corresponde a un conflicto esperado, documenta y comprueba la regla que lo justifica.

Si corresponde a fixtures incorrectos, corrige exclusivamente la preparación de la prueba, conservando sus expectativas legítimas y documentando la modificación.

Si corresponde a un defecto funcional real, documenta la causa, evidencia y propuesta de corrección independiente. No alteres silenciosamente el comportamiento original.

No confundas una corrección funcional con una integración equivalente de MDD.

Si la incidencia impide establecer una línea base fiable para M-01, detén la integración y declara la fase bloqueada, conservando el diagnóstico realizado.

Genera un informe en:

\`docs/mdd/evidencias/f05/DIAGNOSTICO_HTTP_409.md\`

## 5. Análisis del código existente

Inspecciona exclusivamente los archivos relevantes de Logistics, particularmente:

- services/logistics-service/src/shipments/shipments.service.ts
- services/logistics-service/src/generated/pick-pack.generated.ts
- Los tipos y controladores relacionados.
- Los repositorios correspondientes.
- Las pruebas existentes.
- El modelo PIM de M-01.
- El PSM generado.
- Los transformadores M2M y M2T asociados.

Identifica los puntos exactos de integración definidos en ARQUITECTURA_MDD.md.

No rediseñes la infraestructura implementada en la fase 04.

## 6. Pruebas de caracterización previas

Antes de sustituir la política original, crea o reutiliza pruebas de caracterización independientes del código generado.

Establece resultados esperados a partir de los contratos y comportamiento comprobado.

Cubre, cuando corresponda:

- Transiciones permitidas.
- Transiciones prohibidas.
- Estados iniciales.
- Estados terminales.
- Repetición de comandos.
- Ausencia de dirección.
- Ausencia de repartidor.
- Empleado autorizado.
- Administrador autorizado.
- Repartidor asignado.
- Repartidor no asignado.
- Usuarios sin permisos.
- Cancelación elegible.
- Conflictos HTTP 409.
- Historial de transiciones.
- Eventos publicados.
- Efectos de persistencia.

Ejecuta estas pruebas contra la implementación original todavía activa.

Registra las expectativas, resultados, condiciones y evidencias.

Conserva los casos de prueba sin modificar sus oráculos después de integrar el código generado.

## 7. Validación de modelos

Reutiliza los modelos PIM y PSM implementados durante la fase 04.

Verifica que representan fielmente:

- PENDING.
- PACKING.
- SHIPPED.
- DELIVERED.
- Cualquier estado adicional comprobado.
- Transiciones.
- Actores.
- Permisos.
- Guardias.
- Restricciones.
- Precondiciones.

Comprueba su correspondencia con la política original.

Si detectas discrepancias, determina cuál es la fuente normativa según los contratos y decisiones existentes.

No alteres reglas de negocio para facilitar la generación.

Realiza modificaciones mínimas a los modelos únicamente cuando sean necesarias para preservar el comportamiento original.

Documenta cualquier diferencia.

## 8. Regeneración de artefactos

Ejecuta los comandos MDD correspondientes:

- npm run mdd:validate
- npm run mdd:transform
- npm run mdd:generate
- npm run mdd:check
- npm run mdd:test

Comprueba que \`pick-pack.generated.ts\` se obtiene realmente del modelo mediante las transformaciones existentes.

No edites manualmente el archivo generado.

Si una modificación es necesaria, debe proceder del PIM, metamodelo o transformación correspondiente.

Conserva la validez de los tres pilotos, aunque solamente se integre M-01.

## 9. Integración funcional

Integra:

\`services/logistics-service/src/generated/pick-pack.generated.ts\`

en los puntos establecidos por ARQUITECTURA_MDD.md.

La política generada deberá participar efectivamente en las decisiones de transición del servicio.

Adapta los consumidores existentes cuando sea necesario.

Conserva:

- Contratos HTTP.
- Estados.
- Códigos y mensajes de error.
- Orden de validaciones cuando sea observable.
- Autorización.
- Asignación de repartidores.
- Historial.
- Eventos.
- Correlation IDs.
- Transacciones.
- Persistencia.
- Interfaz visual.

No mantengas una implementación manual paralela que haga irrelevante la política generada.

No elimines validaciones independientes de seguridad o persistencia que deban seguir bajo responsabilidad del servicio.

No modifiques la interfaz gráfica.

No intervengas todavía en Inventory ni Realtime.

## 10. Pruebas posteriores a la integración

Ejecuta exactamente las mismas pruebas de caracterización utilizadas antes de modificar la implementación.

Compara los resultados:

- Estado anterior.
- Estado posterior.
- Permisos.
- Respuestas HTTP.
- Códigos y mensajes.
- Historial.
- Eventos.
- Efectos de negocio.

Verifica que las diferencias se limiten a elementos no deterministas debidamente justificados.

No cambies las expectativas de las pruebas para obtener resultados favorables.

Si detectas regresiones, investiga y corrige la integración.

Si no puedes conservar el comportamiento requerido, revierte la intervención correspondiente y documenta el bloqueo.

## 11. Demostración de transformación efectiva

Realiza una demostración aislada que pruebe que el modelo controla el comportamiento de la política.

Utiliza una copia temporal o fixture independiente.

Modifica una regla válida del modelo PIM.

Ejecuta M2M y M2T.

Comprueba que:

1. Cambia el PSM correspondiente.
2. Cambia el artefacto TypeScript generado.
3. Cambia de manera observable el resultado de la política.
4. El adaptador consumidor utiliza la política generada.

Registra los resultados anteriores y posteriores.

No apliques el cambio demostrativo a las reglas comerciales definitivas ni debilites controles de seguridad.

Verifica al finalizar que el modelo y código canónicos conservan su estado correcto.

## 12. Validación técnica y de integración

Ejecuta:

- Las pruebas MDD existentes.
- Las nuevas pruebas de caracterización.
- Las suites específicas de Logistics.
- Lint de archivos afectados.
- Typecheck de Logistics.
- Build independiente de Logistics.
- mdd:check.

Cuando el entorno lo permita, ejecuta los casos de integración y E2E relevantes de Pick & Pack mediante Docker Compose aislado y Playwright.

Comprueba el flujo real de preparación y despacho, incluyendo las guardias pertinentes.

No ejecutes las suites completas de los diez microservicios si no son necesarias para esta intervención.

No presentes resultados obtenidos mediante mocks como pruebas completas de integración.

Registra los comandos, códigos de salida y resultados reales.

## 13. Documentación y evidencias

Genera:

\`docs/mdd/PILOTO_M01_PICK_PACK.md\`

Incluye:

- Objetivo.
- Diagnóstico del HTTP 409.
- Modelo UML relacionado.
- Metamodelo.
- PIM.
- PSM.
- Transformaciones.
- Código generado.
- Punto de integración.
- Diferencias entre implementación anterior y posterior.
- Pruebas de caracterización.
- Pruebas posteriores.
- Demostración de mutación.
- Resultados.
- Limitaciones.
- Mecanismo de reversión.

Almacena las evidencias sanitizadas en:

\`docs/mdd/evidencias/f05/\`

Actualiza:

- ESTADO_PROYECTO.md.
- BITACORA.md.
- PROMPTS.md.
- DECISIONES.md.
- MATRIZ_TRAZABILIDAD.md.
- MATRIZ_CUMPLIMIENTO.md.

Registra este prompt y las decisiones realmente tomadas.

Mantén RNF-09 pendiente de aprobación y medición cuando corresponda.

No declares completamente verificado RNF-10 antes de las pruebas de regresión entre V0, V1 y V2.

## 14. Optimización de tokens

- No repitas las fases anteriores.
- No vuelvas a analizar los diez microservicios.
- No rediseñes la infraestructura MDD.
- Reutiliza las 89 pruebas MDD existentes.
- Prioriza pruebas específicas.
- Inspecciona únicamente archivos relevantes.
- Guarda logs extensos en archivos.
- Evita subagentes innecesarios.
- Limita los intentos repetitivos ante bloqueos.
- No amplíes el alcance.

## 15. Criterios de aceptación

La fase estará completada únicamente cuando:

1. La incidencia HTTP 409 esté suficientemente caracterizada.
2. Exista una línea base fiable del comportamiento original.
3. El modelo PIM y el PSM sean válidos.
4. Las transformaciones M2M y M2T funcionen.
5. El servicio Logistics utilice efectivamente el código generado.
6. Las pruebas anteriores y posteriores produzcan resultados equivalentes.
7. Las pruebas MDD y de Logistics estén aprobadas.
8. El código compile correctamente.
9. No existan regresiones comprobadas.
10. La mutación controlada demuestre que el modelo determina el comportamiento.
11. Las verificaciones de integración requeridas estén aprobadas.
12. La documentación y trazabilidad estén actualizadas.

Si algún criterio obligatorio permanece bloqueado, declara el estado real de la fase.

## 16. Entrega

Presenta:

- Diagnóstico definitivo o provisional del HTTP 409.
- Archivos modificados.
- Modelo integrado.
- Artefacto generado.
- Funciones consumidoras.
- Pruebas antes y después.
- Resultados de integración.
- Regresiones detectadas.
- Evidencias de mutación.
- Estado de Git.
- Pendientes.
- Preparación para la fase 06.

Crea un commit local cuando los criterios de aceptación estén satisfechos.

No realices push ni merge.

Ejecuta exclusivamente la fase 05.

No avances a la fase 06 sin autorización.
````

## P-MDD-06 · Integración del piloto estructural de Inventory

**Fecha** 28 de noviembre de 2026, Ciudad de México. **Ejecutor** agente principal de Codex.

````markdown
# FASE 06 — Implementación e integración del piloto MDD estructural: Inventory

## 1. Contexto

Las fases 00 a 05 ya fueron realizadas.

La fase 04 implementó la infraestructura MDD, los metamodelos, transformadores M2M, generadores M2T y cinco comandos npm.

La fase 05 integró satisfactoriamente M-01 en Logistics, con:

- 35 pruebas de Logistics aprobadas antes y después.
- 89 pruebas MDD aprobadas.
- Dos pruebas Playwright aprobadas antes y después.
- Mutación comprobada sobre el servicio real.
- Diagnóstico definitivo del HTTP 409 histórico.
- Conservación de los contenedores principales.

El último commit reportado es \`e5b6e2b\`, en la rama \`feature/mdd-fase-05-pick-pack\`, con árbol limpio.

Lee:

- AGENTS.md.
- docs/mdd/ESTADO_PROYECTO.md.
- docs/mdd/ARQUITECTURA_MDD.md.
- docs/mdd/INFRAESTRUCTURA_MDD.md.
- docs/mdd/MATRIZ_TRAZABILIDAD.md.
- La ficha técnica y los modelos UML del piloto M-03.
- Las evidencias relevantes de Inventory de la fase 01.

Reutiliza la infraestructura y las metodologías verificadas durante las fases 04 y 05.

No repitas la auditoría ni el diseño arquitectónico.

## 2. Protección del proyecto

Verifica el estado real de Git.

Crea una rama local \`feature/mdd-fase-06-inventory\`, o equivalente no conflictivo, a partir de la revisión que contiene la fase 05.

Conserva los commits, modelos, pruebas y entregables anteriores.

No sobrescribas modificaciones ajenas.

No realices push ni merge a main.

## 3. Objetivo

Actúa como ingeniero sénior especializado en:

- Desarrollo Basado en Modelos.
- Modelado estructural.
- TypeScript.
- NestJS.
- PostgreSQL.
- Gestión de inventarios.
- Restricciones e invariantes.
- Testing y equivalencia funcional.

Implementa exclusivamente:

- Piloto M-03.
- Requisito RF-10.
- Microservicio inventory-service.

Integra los cálculos, predicados y restricciones generados por la infraestructura MDD dentro del flujo real de Inventory.

Demuestra la cadena:

RF-10 → Modelo UML estructural → Metamodelo → PIM → M2M → PSM → M2T → Código TypeScript generado → Inventory → Pruebas.

## 4. Análisis del comportamiento original

Inspecciona exclusivamente los archivos relevantes de:

- services/inventory-service/src/inventory/
- services/inventory-service/src/generated/stock-rules.generated.ts
- DTO y tipos relacionados.
- Repositorios.
- Migraciones PostgreSQL.
- Consultas SQL.
- Pruebas existentes.
- PIM y PSM de M-03.
- Transformadores M2M y M2T correspondientes.

Identifica los puntos exactos de integración establecidos en ARQUITECTURA_MDD.md.

Determina cómo se calculan y validan actualmente:

- Existencias físicas.
- Cantidades reservadas.
- Disponibilidad.
- Punto de reorden.
- Inventario bajo.
- Inventario agotado.
- Límites de cantidades.
- Restricciones de integridad.

Comprueba el comportamiento de TypeScript y PostgreSQL.

Distingue las responsabilidades de:

- Validaciones de entrada.
- Reglas del dominio.
- Restricciones de persistencia.
- Transacciones.
- Bloqueos y concurrencia.

No asumas que todas estas responsabilidades deben trasladarse al código generado.

## 5. Pruebas de caracterización previas

Antes de modificar la implementación funcional, crea o reutiliza pruebas de caracterización independientes del código generado.

Incluye, cuando corresponda:

- Inventario suficiente.
- Inventario bajo.
- Inventario agotado.
- Disponibilidad exacta en el umbral.
- Disponibilidad inmediatamente superior al umbral.
- Disponibilidad inmediatamente inferior al umbral.
- Umbral nulo.
- Umbral cero.
- Reservas parciales.
- Reservas iguales a las existencias.
- Reservas superiores a las existencias.
- Cantidades negativas.
- Cantidades cero.
- Cantidades no enteras.
- Valores fuera del rango admitido.
- Movimientos y ajustes de inventario.
- Reservas y liberación de reservas.
- Solicitudes concurrentes sobre las mismas existencias, cuando sean relevantes.

Comprueba también los códigos HTTP, errores, respuestas, resultados SQL, cambios persistidos y efectos secundarios pertinentes.

Utiliza datos sintéticos y un entorno aislado para las pruebas que requieran PostgreSQL.

No modifiques las bases de datos del entorno principal.

Ejecuta las pruebas contra el comportamiento original de Inventory antes de integrar M-03.

Registra los comandos, expectativas y resultados reales.

Conserva los oráculos de las pruebas para la comparación posterior.

Si detectas una incidencia preexistente, caracterízala y documenta su naturaleza.

No corrijas silenciosamente defectos funcionales ajenos a la integración MDD.

## 6. Validación del modelo estructural

Reutiliza el PIM y PSM de M-03 implementados durante la fase 04.

Comprueba que representan correctamente las reglas reales del dominio, incluyendo:

- Disponible = existencias menos reservas.
- Umbral inclusivo cuando corresponda.
- No negatividad.
- Reservas menores o iguales a las existencias.
- Semántica original de los umbrales nulos.
- Restricciones de tipos y cantidades.
- Predicados de inventario bajo.

Verifica especialmente la correspondencia con las consultas y restricciones SQL.

Considera diferencias semánticas entre TypeScript y PostgreSQL relativas a:

- NULL.
- Comparaciones.
- Tipos numéricos.
- Conversión de datos.
- Valores límite.

Si detectas discrepancias, realiza únicamente las modificaciones necesarias para conservar la semántica original y documenta su justificación.

No inventes reglas comerciales.

No elimines restricciones de PostgreSQL por el hecho de que existan validaciones generadas.

## 7. Transformaciones M2M y M2T

Utiliza la infraestructura existente para transformar el PIM de Inventory en su descriptor PSM y generar:

\`services/inventory-service/src/generated/stock-rules.generated.ts\`

Ejecuta:

- npm run mdd:validate
- npm run mdd:transform
- npm run mdd:generate
- npm run mdd:check
- npm run mdd:test

Verifica que los artefactos generados procedan efectivamente del modelo.

No edites manualmente archivos generados.

Si necesitas modificar un artefacto, realiza el cambio en la fuente correspondiente y regenera.

Conserva la validez y el comportamiento de los otros dos pilotos.

No rediseñes la infraestructura MDD salvo que exista un defecto técnico demostrado que impida la integración.

## 8. Integración funcional de M-03

Integra \`stock-rules.generated.ts\` en los puntos establecidos por ARQUITECTURA_MDD.md.

Los cálculos o predicados generados deben participar efectivamente en el flujo real de Inventory.

Adapta los consumidores existentes cuando sea necesario.

Evita mantener una implementación TypeScript manual paralela que haga irrelevante el modelo generado.

Conserva:

- Contratos HTTP.
- Códigos y mensajes de error.
- Autorización.
- DTO.
- Tipos públicos.
- Movimientos de inventario.
- Reservas.
- Auditoría.
- Eventos.
- Transacciones.
- Bloqueos.
- Consistencia de datos.
- Persistencia.
- Comportamiento observable.
- Interfaz visual.

No traslades operaciones atómicas de PostgreSQL a comprobaciones no atómicas en TypeScript.

No elimines protecciones contra condiciones de carrera.

Conserva las restricciones SQL y comprueba su equivalencia con los predicados generados.

Documenta las reglas que necesariamente deben permanecer en PostgreSQL.

No intervengas todavía en \`stock-event.generated.ts\`, \`stock-binding.generated.ts\` ni en la integración arquitectónica M-05.

Esa intervención corresponde a la fase 07.

## 9. Pruebas posteriores a la integración

Ejecuta exactamente las mismas pruebas de caracterización utilizadas antes de la modificación.

Compara:

- Valores calculados.
- Resultados de predicados.
- Respuestas HTTP.
- Errores.
- Existencias físicas.
- Reservas.
- Disponibilidad.
- Estado de persistencia.
- Movimientos.
- Eventos.
- Efectos secundarios.
- Comportamiento ante operaciones concurrentes, cuando corresponda.

Utiliza condiciones, datos y expectativas equivalentes.

Normaliza exclusivamente elementos no deterministas justificados.

No modifiques las expectativas para ocultar regresiones.

Investiga cualquier discrepancia.

Si no puedes preservar el comportamiento requerido, revierte la intervención correspondiente y documenta el bloqueo.

## 10. Comprobación de equivalencia con PostgreSQL

Diseña pruebas dirigidas que comparen los predicados generados con las condiciones SQL originales.

Incluye:

- Disponibilidad superior, inferior e igual al punto de reorden.
- Umbral nulo.
- Umbral cero.
- Inventario agotado.
- Reservas parciales.
- Valores límite admitidos.

Cuando sea viable, utiliza una tabla parametrizada de casos o pruebas diferenciales.

Ejecuta las comparaciones contra una instancia PostgreSQL real del entorno aislado.

No presentes comprobaciones exclusivamente mediante mocks como equivalencia SQL demostrada.

Documenta cualquier diferencia de semántica y su tratamiento.

## 11. Demostración de mutación controlada

Reproduce la metodología utilizada exitosamente en la fase 05.

Utiliza una copia temporal e independiente.

Modifica una regla válida del PIM de Inventory, preferentemente una condición de frontera del predicado de inventario bajo, siempre que sea compatible con el metamodelo y permita una demostración segura.

Ejecuta las transformaciones M2M y M2T.

Comprueba que:

1. Cambia el modelo PSM.
2. Cambia el código TypeScript generado.
3. Cambia el resultado del predicado o cálculo.
4. Un consumidor real de Inventory presenta el comportamiento derivado del modelo modificado.
5. El comportamiento de los demás pilotos permanece intacto.

Selecciona un escenario que permita observar claramente la diferencia entre el modelo original y el mutado.

No debilites restricciones de integridad, autorización ni protecciones de concurrencia.

No alteres definitivamente las reglas comerciales.

Al finalizar, restaura o elimina exclusivamente la copia temporal y comprueba mediante mdd:check que los artefactos canónicos están intactos.

Registra los hashes, comandos, datos, resultados y evidencias de la demostración.

## 12. Validación técnica y de integración

Ejecuta:

- Las 89 pruebas MDD existentes y las adicionales necesarias.
- Los cinco comandos npm MDD.
- Las pruebas específicas de Inventory.
- Las pruebas de caracterización.
- Las pruebas de equivalencia SQL.
- Lint.
- Typecheck.
- Build independiente de Inventory.
- mdd:check.

Ejecuta pruebas específicas de Logistics suficientes para verificar que M-01 no fue afectado si modificaste infraestructura compartida.

Utiliza Docker Compose aislado para verificar la integración real con PostgreSQL y los recorridos funcionales pertinentes.

Reutiliza la estrategia de aislamiento comprobada durante la fase 05.

Verifica que los contenedores principales, redes y volúmenes existentes no sean alterados.

Retira exclusivamente los recursos temporales creados por esta fase.

No ejecutes suites completas de los diez microservicios salvo necesidad técnica justificada.

Registra códigos de salida y resultados reales.

## 13. Documentación y trazabilidad

Genera:

\`docs/mdd/PILOTO_M03_INVENTORY.md\`

Incluye:

- Objetivo.
- Modelo UML estructural.
- Metamodelo.
- PIM.
- PSM.
- Transformaciones M2M y M2T.
- Código generado.
- Puntos de integración.
- Invariantes y restricciones.
- Relación entre reglas generadas y SQL.
- Responsabilidades de persistencia y concurrencia.
- Comparación antes y después.
- Pruebas de caracterización.
- Equivalencia SQL.
- Demostración de mutación.
- Resultados.
- Limitaciones.
- Mecanismo de reversión.

Guarda las evidencias sanitizadas en:

\`docs/mdd/evidencias/f06/\`

Actualiza:

- ESTADO_PROYECTO.md.
- BITACORA.md.
- PROMPTS.md.
- DECISIONES.md.
- MATRIZ_TRAZABILIDAD.md.
- MATRIZ_CUMPLIMIENTO.md.

Registra este prompt, comandos, decisiones y resultados reales.

## 14. Conservación de pendientes

Mantén documentada la ventana de concurrencia del tablero de Pick & Pack identificada durante la fase 05.

No intentes corregirla como parte de Inventory.

Mantén RNF-09 pendiente de aprobación y medición de sus objetivos cuantitativos.

Mantén RNF-10 pendiente de la comparación completa V0/V1/V2.

No declares equivalencia global a partir únicamente de las pruebas de M-03.

## 15. Optimización del consumo de tokens

- No repitas fases anteriores.
- Reutiliza los modelos y transformadores existentes.
- Reutiliza las estrategias de testing de la fase 05.
- Inspecciona únicamente archivos relevantes.
- No vuelvas a analizar los diez microservicios.
- No rediseñes la arquitectura MDD.
- No utilices subagentes innecesariamente.
- Prioriza pruebas específicas y diferenciales.
- Guarda logs extensos en archivos.
- Evita documentación redundante.
- No amplíes el alcance.

## 16. Criterios de aceptación

La fase se considerará completada únicamente cuando:

1. Exista una línea base fiable del comportamiento original de Inventory.
2. Los modelos PIM y PSM sean válidos.
3. Las transformaciones M2M y M2T funcionen.
4. El microservicio utilice efectivamente los artefactos generados.
5. Las pruebas anteriores y posteriores produzcan resultados equivalentes.
6. Se compruebe la equivalencia entre predicados generados y condiciones SQL relevantes.
7. Se conserven las restricciones de integridad y concurrencia.
8. Las pruebas MDD y las pruebas específicas de Inventory estén aprobadas.
9. Lint, typecheck y build estén aprobados.
10. Una mutación controlada demuestre que el modelo determina el comportamiento del código y su consumidor.
11. Los artefactos canónicos permanezcan intactos.
12. No se introduzcan regresiones comprobadas.
13. Las verificaciones obligatorias de integración estén aprobadas.
14. La documentación y trazabilidad estén actualizadas.

Si un criterio obligatorio queda bloqueado, declara el estado real de la fase y documenta la evidencia disponible.

## 17. Entrega

Al finalizar, presenta:

- Modelo estructural integrado.
- Artefactos generados.
- Funciones consumidoras.
- Archivos modificados.
- Pruebas antes y después.
- Resultados de equivalencia SQL.
- Resultados de integración.
- Resultados de la mutación.
- Estado de los demás pilotos.
- Regresiones o bloqueos.
- Estado de Git.
- Preparación para la fase 07.

Crea un commit local cuando los criterios de aceptación estén satisfechos.

No incluyas cambios ajenos, secretos ni datos sensibles.

No realices push ni merge.

Ejecuta exclusivamente la fase 06.

No avances a la fase 07 sin autorización.
````

## P-MDD-07 · Inventory, RabbitMQ y Realtime

Encargo recibido por el agente principal.

````text
\# FASE 07 — Implementación e integración del piloto MDD arquitectónico: Inventory → RabbitMQ → Realtime\
\
\## 1. Contexto\
\
Las fases 00 a 06 ya fueron realizadas.\
\
La infraestructura MDD implementada durante la fase 04 cuenta con tres metamodelos, tres PIM, tres PSM, tres transformadores M2M, tres emisores M2T, cuatro módulos TypeScript generados y cinco comandos npm.\
\
La fase 05 integró M-01 en Logistics y comprobó la equivalencia funcional antes y después, incluyendo una mutación sobre el servicio real.\
\
La fase 06 integró M-03 en Inventory con:\
\
\- 13/13 pruebas Vitest aprobadas antes y después.\
\- 7/7 pruebas de integración con PostgreSQL y RabbitMQ reales.\
\- 7/7 casos de equivalencia SQL–TypeScript.\
\- 89/89 pruebas MDD aprobadas.\
\- Cinco comandos MDD funcionales.\
\- Lint, typecheck y build independiente aprobados.\
\- Mutación del modelo comprobada sobre el servicio real.\
\
El último commit reportado es \`d8083ea\`, en la rama \`feature/mdd-fase-06-inventory\`, con árbol limpio.\
\
Lee obligatoriamente:\
\
\- AGENTS.md.\
\- AUDITORIA_TECNICA.md, únicamente las secciones relevantes.\
\- docs/mdd/ESTADO_PROYECTO.md.\
\- docs/mdd/PLAN_MAESTRO.md.\
\- docs/mdd/ARQUITECTURA_MDD.md.\
\- docs/mdd/INFRAESTRUCTURA_MDD.md.\
\- docs/mdd/PILOTO_M03_INVENTORY.md.\
\- docs/mdd/MATRIZ_TRAZABILIDAD.md.\
\- La ficha técnica y modelos UML de M-05.\
\- Las evidencias pertinentes de las fases 01, 04 y 06.\
\
No repitas la auditoría, el modelado UML ni el diseño de infraestructura.\
\
\## 2. Protección del proyecto\
\
Verifica el estado real de Git y la disponibilidad de los commits anteriores.\
\
Crea una rama local \`feature/mdd-fase-07-rabbitmq-realtime\`, o equivalente no conflictivo, que conserve todos los entregables de las fases anteriores.\
\
No sobrescribas modificaciones ajenas.\
\
No realices push ni merge a main.\
\
Conserva la independencia de compilación y despliegue de los microservicios.\
\
\## 3. Rol y objetivo\
\
Actúa como arquitecto sénior especializado en:\
\
\- Desarrollo Basado en Modelos.\
\- Modelado arquitectónico.\
\- Arquitecturas orientadas a eventos.\
\- RabbitMQ.\
\- NestJS.\
\- TypeScript.\
\- Socket.IO.\
\- Transactional Outbox.\
\- Contratos distribuidos.\
\- Pruebas de integración.\
\
Implementa exclusivamente:\
\
\- Piloto M-05.\
\- Requisito RF-13.\
\- Productor: Inventory.\
\- Consumidor: Realtime.\
\- Evento: inventory.stock.changed.v1.\
\
Integra los artefactos generados por MDD dentro de los puntos reales de publicación y consumo.\
\
Demuestra la cadena:\
\
RF-13 → UML arquitectónico → Metamodelo → PIM → M2M → PSM → M2T → Contrato y binding TypeScript → Inventory → RabbitMQ → Realtime → Socket.IO → Pruebas.\
\
\## 4. Análisis de la arquitectura existente\
\
Inspecciona exclusivamente los archivos relevantes de:\
\
\- services/inventory-service/.\
\- services/realtime-service/.\
\- services/inventory-service/src/generated/stock-event.generated.ts.\
\- services/realtime-service/src/generated/stock-binding.generated.ts.\
\- Configuraciones pertinentes de RabbitMQ.\
\- Contratos y tipos de eventos.\
\- Publicadores y consumidores.\
\- Implementación del outbox.\
\- Configuración de Socket.IO.\
\- Modelos PIM y PSM de M-05.\
\- Transformadores M2M y M2T asociados.\
\
Identifica los puntos de integración definidos en ARQUITECTURA_MDD.md.\
\
Determina mediante código y configuración reales:\
\
\- Productor.\
\- Consumidor.\
\- Nombre y versión del evento.\
\- Esquema del mensaje.\
\- Envelope del evento.\
\- Exchange y tipo.\
\- Routing key.\
\- Cola.\
\- Binding.\
\- Durabilidad.\
\- Confirmaciones de publicación.\
\- Acknowledgements.\
\- Reintentos.\
\- Dead-letter exchange y dead-letter queue.\
\- Políticas de recuperación.\
\- Tratamiento de eventos duplicados.\
\- Validación de mensajes.\
\- Correlation IDs.\
\- Autorización y distribución mediante Socket.IO.\
\
Diferencia características realmente implementadas de aquellas no disponibles.\
\
No inventes garantías de entrega, orden, deduplicación o recuperación.\
\
\## 5. Pruebas de caracterización previas\
\
Antes de modificar los puntos de publicación y consumo, crea o reutiliza pruebas independientes del código generado.\
\
Caracteriza, según corresponda:\
\
\- Nombre y versión del evento.\
\- Estructura del mensaje.\
\- Tipos y campos obligatorios.\
\- Exchange.\
\- Routing key.\
\- Binding.\
\- Cola.\
\- Durabilidad.\
\- DLQ.\
\- Reintentos.\
\- Publicación desde Inventory.\
\- Persistencia y procesamiento del outbox.\
\- Confirmación del broker.\
\- Consumo por Realtime.\
\- Propagación mediante Socket.IO.\
\- Eventos repetidos.\
\- Eventos inválidos.\
\- Eventos de versiones incompatibles.\
\- Comportamiento ante fallos controlados.\
\- Recuperación según las políticas realmente implementadas.\
\- Autorización de clientes suscritos.\
\
Establece los resultados esperados a partir de los contratos y comportamiento comprobado, no del código generado.\
\
Ejecuta las pruebas contra la implementación original todavía activa.\
\
Utiliza Docker Compose aislado, PostgreSQL, RabbitMQ y clientes Socket.IO reales cuando corresponda.\
\
Reutiliza las estrategias de aislamiento verificadas en las fases 05 y 06.\
\
No utilices las bases de datos ni el broker del proyecto principal para pruebas destructivas.\
\
Conserva los casos y sus oráculos para la comparación posterior.\
\
Registra comandos, códigos de salida y resultados reales.\
\
\## 6. Validación del modelo arquitectónico\
\
Reutiliza el PIM y PSM de M-05 implementados en la fase 04.\
\
Verifica que representen fielmente la arquitectura original.\
\
Comprueba:\
\
\- Identificadores de componentes.\
\- Productores y consumidores.\
\- Evento y versión.\
\- Contratos.\
\- Relaciones arquitectónicas.\
\- Exchange y routing key.\
\- Cola y bindings.\
\- Durabilidad.\
\- Reintentos.\
\- DLQ.\
\- Compatibilidad de plataforma.\
\
Distingue los conceptos independientes de plataforma del PIM y los elementos específicos de RabbitMQ del PSM.\
\
No conviertas el PIM en una copia directa de la configuración RabbitMQ.\
\
Si detectas discrepancias, determina su causa y realiza únicamente las adaptaciones necesarias para preservar la arquitectura y el comportamiento original.\
\
Documenta cualquier modificación.\
\
\## 7. Transformaciones M2M y M2T\
\
Utiliza la infraestructura MDD existente para generar:\
\
\- Descriptor PSM de M-05.\
\- services/inventory-service/src/generated/stock-event.generated.ts.\
\- services/realtime-service/src/generated/stock-binding.generated.ts.\
\
Ejecuta:\
\
\- npm run mdd:validate\
\- npm run mdd:transform\
\- npm run mdd:generate\
\- npm run mdd:check\
\- npm run mdd:test\
\
Comprueba que ambos módulos TypeScript procedan realmente del modelo mediante M2M y M2T.\
\
Verifica la compatibilidad entre los artefactos del productor y consumidor.\
\
No edites manualmente los archivos generados.\
\
Cualquier modificación necesaria deberá efectuarse en el modelo, metamodelo o transformación correspondiente.\
\
Conserva los artefactos canónicos de M-01 y M-03.\
\
\## 8. Integración en Inventory\
\
Integra \`stock-event.generated.ts\` en los puntos de publicación previstos en ARQUITECTURA_MDD.md.\
\
El contrato generado debe utilizarse efectivamente en la construcción, identificación o publicación del evento real.\
\
Conserva:\
\
\- Nombre y versión del evento.\
\- Estructura del mensaje.\
\- Tipos públicos.\
\- Routing key.\
\- Correlation IDs.\
\- Transactional Outbox.\
\- Atomicidad de las operaciones.\
\- Persistencia.\
\- Confirmaciones de publicación.\
\- Mecanismos de recuperación.\
\- Comportamiento existente del piloto M-03.\
\
No cambies los cálculos de existencias ni los predicados de stock bajo integrados en la fase 06.\
\
No alteres las transacciones ni introduzcas publicaciones directas que eviten el outbox existente.\
\
Evita duplicar manualmente constantes o contratos que deban proceder del código generado.\
\
\## 9. Integración en Realtime\
\
Integra \`stock-binding.generated.ts\` en los puntos de configuración y consumo previstos por ARQUITECTURA_MDD.md.\
\
Los elementos generados deben participar efectivamente en la configuración del consumidor o su binding.\
\
Conserva:\
\
\- Exchange.\
\- Routing key.\
\- Cola.\
\- Durabilidad.\
\- Argumentos de declaración.\
\- DLQ.\
\- Reintentos.\
\- Confirmaciones y acknowledgements.\
\- Validación del evento.\
\- Autorización.\
\- Distribución mediante Socket.IO.\
\- Nombres de eventos públicos.\
\- Rooms o canales existentes.\
\- Comportamiento observable de los clientes.\
\
No mantengas configuraciones manuales paralelas que hagan irrelevante el artefacto generado.\
\
No elimines controles independientes de seguridad, infraestructura o resiliencia.\
\
No introduzcas dependencias de compilación directa entre Inventory y Realtime.\
\
\## 10. Compatibilidad entre productor y consumidor\
\
Comprueba que ambos servicios continúen siendo compatibles respecto a:\
\
\- Nombre del evento.\
\- Versión.\
\- Estructura del mensaje.\
\- Tipos de datos.\
\- Exchange.\
\- Routing key.\
\- Binding.\
\- Configuración de RabbitMQ.\
\
Diseña pruebas que rechacen modelos o contratos incompatibles según las restricciones de la arquitectura.\
\
Verifica que los servicios puedan compilarse independientemente.\
\
No introduzcas un paquete compartido obligatorio que contradiga el diseño aprobado en la fase 03.\
\
No cambies la topología canónica de RabbitMQ.\
\
\## 11. Pruebas posteriores a la integración\
\
Ejecuta exactamente las mismas pruebas de caracterización utilizadas antes de integrar los artefactos generados.\
\
Compara:\
\
\- Mensajes publicados.\
\- Contratos.\
\- Metadatos.\
\- Eventos.\
\- Routing keys.\
\- Bindings.\
\- Configuración del broker.\
\- Procesamiento del outbox.\
\- Consumo.\
\- Efectos observables.\
\- Notificaciones mediante Socket.IO.\
\- Respuestas ante errores.\
\- Recuperación.\
\- Eventos duplicados, cuando corresponda.\
\
Utiliza condiciones, datos y expectativas equivalentes.\
\
Normaliza únicamente valores no deterministas debidamente justificados, como timestamps o identificadores aleatorios.\
\
No elimines diferencias relevantes durante la normalización.\
\
No modifiques expectativas para ocultar defectos.\
\
Investiga cualquier regresión.\
\
Si no puedes preservar el comportamiento original, revierte la intervención correspondiente y documenta el bloqueo.\
\
\## 12. Integración real con RabbitMQ y Socket.IO\
\
En un entorno Docker Compose aislado, verifica el recorrido completo:\
\
1\. Ejecutar una operación legítima de Inventory que produzca un cambio de stock.\
2\. Comprobar la persistencia de la operación.\
3\. Comprobar la creación y procesamiento del registro correspondiente del outbox.\
4\. Confirmar la publicación del evento en RabbitMQ.\
5\. Verificar su enrutamiento.\
6\. Comprobar su consumo por Realtime.\
7\. Verificar la emisión correspondiente mediante Socket.IO.\
8\. Comprobar la recepción desde un cliente autorizado.\
9\. Comprobar las restricciones de acceso cuando sean pertinentes.\
\
Utiliza datos sintéticos y mecanismos verificables de sincronización.\
\
Evita depender exclusivamente de esperas arbitrarias para coordinar operaciones asíncronas.\
\
Comprueba las condiciones reales de publicación y consumo mediante logs, estados, resultados del broker y observaciones del cliente.\
\
No consideres suficiente una prueba que invoque directamente el consumidor sin pasar por RabbitMQ.\
\
No consideres suficiente una prueba que invoque directamente el gateway sin comprobar el recorrido previo.\
\
No declares aprobada una integración real basándote exclusivamente en mocks.\
\
\## 13. Demostración de mutación arquitectónica controlada\
\
Reproduce la metodología utilizada en las fases 05 y 06.\
\
Selecciona una modificación válida, reversible y segura de un elemento arquitectónico permitido por el metamodelo.\
\
Preferentemente utiliza una variación controlada del nombre de la cola y su DLQ, cuya generación ya fue comprobada en la fase 04.\
\
Utiliza una copia temporal e independiente del proyecto y un broker aislado.\
\
Si dicha modificación no permite demostrar un efecto observable seguro, selecciona otro elemento arquitectónico válido y justifica la decisión.\
\
Ejecuta M2M y M2T.\
\
Comprueba:\
\
1\. Cambio efectivo del PIM.\
2\. Cambio correspondiente del PSM.\
3\. Cambio del TypeScript generado.\
4\. Utilización efectiva de los artefactos por los adaptadores reales.\
5\. Cambio observable en la topología, configuración o comportamiento del broker.\
6\. Compatibilidad entre productor y consumidor cuando la mutación deba preservarla.\
7\. Conservación de los demás pilotos.\
\
Comprueba el resultado mediante RabbitMQ real y no exclusivamente mediante inspección del código generado.\
\
Si resulta viable, demuestra también que el evento continúa llegando al consumidor y al cliente Socket.IO bajo la configuración mutada compatible.\
\
No apliques permanentemente la modificación demostrativa.\
\
No debilites políticas de seguridad, recuperación, autorización o integridad.\
\
No modifiques las reglas comerciales definitivas.\
\
No alteres el broker principal.\
\
Registra modelos, hashes, comandos, configuración observada y resultados.\
\
Al finalizar, retira los recursos temporales y ejecuta mdd:check sobre los artefactos canónicos.\
\
\## 14. Validación técnica\
\
Ejecuta:\
\
\- Las pruebas MDD existentes.\
\- Los cinco comandos npm MDD.\
\- Pruebas específicas de Inventory.\
\- Pruebas específicas de Realtime.\
\- Pruebas de contratos.\
\- Pruebas de caracterización.\
\- Pruebas de integración real.\
\- Lint.\
\- Typecheck de ambos servicios.\
\- Build independiente de Inventory.\
\- Build independiente de Realtime.\
\- mdd:check.\
\
Comprueba mediante pruebas dirigidas que M-01 y M-03 no hayan sido afectados si se modificó infraestructura compartida.\
\
No ejecutes todavía las suites completas de los diez microservicios, salvo necesidad técnica justificada.\
\
La validación integral de V1 corresponde a la fase 08.\
\
Registra códigos de salida, cantidades de pruebas y resultados reales.\
\
\## 15. Protección de Docker y recursos\
\
Antes de crear el entorno aislado, registra el estado de los contenedores, redes y volúmenes principales.\
\
En la fase 06 se reportaron:\
\
\- 24 contenedores.\
\- 11 volúmenes.\
\- 22 redes.\
\
Utiliza estas cifras como referencia histórica, no como sustituto de una comprobación actual.\
\
Utiliza nombres, puertos, redes, volúmenes y credenciales independientes para el entorno temporal.\
\
Al finalizar:\
\
\- Retira exclusivamente los recursos temporales creados durante esta fase.\
\- Comprueba que los recursos principales permanezcan intactos.\
\- Verifica que no se hayan modificado datos del entorno principal.\
\- Registra las comprobaciones realizadas.\
\
No utilices comandos globales de limpieza destructiva de Docker.\
\
\## 16. Documentación y evidencias\
\
Genera:\
\
\`docs/mdd/PILOTO_M05_RABBITMQ_REALTIME.md\`\
\
Incluye:\
\
\- Objetivo.\
\- Alcance.\
\- Modelo UML arquitectónico.\
\- Metamodelo.\
\- PIM.\
\- PSM.\
\- Transformaciones M2M y M2T.\
\- Contrato generado.\
\- Binding generado.\
\- Puntos de integración.\
\- Topología original y resultante.\
\- Compatibilidad entre servicios.\
\- Comparación antes y después.\
\- Recorrido completo del evento.\
\- Pruebas.\
\- Mutación arquitectónica.\
\- Resultados.\
\- Limitaciones.\
\- Riesgos.\
\- Estrategia de reversión.\
\
Guarda evidencias sanitizadas en:\
\
\`docs/mdd/evidencias/f07/\`\
\
Incluye, cuando corresponda:\
\
\- Logs relevantes.\
\- Comandos ejecutados.\
\- Códigos de salida.\
\- Hashes.\
\- Contratos observados.\
\- Configuraciones del broker.\
\- Resultados de publicación y consumo.\
\- Resultados de Socket.IO.\
\- Comparación normalizada.\
\- Evidencias de mutación.\
\- Estado de los recursos Docker.\
\
Actualiza:\
\
\- ESTADO_PROYECTO.md.\
\- BITACORA.md.\
\- PROMPTS.md.\
\- DECISIONES.md.\
\- MATRIZ_TRAZABILIDAD.md.\
\- MATRIZ_CUMPLIMIENTO.md.\
\
Registra el prompt realmente utilizado y las decisiones tomadas.\
\
\## 17. Conservación de pendientes\
\
Mantén documentados:\
\
\- La ventana de concurrencia del tablero de Pick & Pack.\
\- Los objetivos cuantitativos RNF-09 pendientes de aprobación y medición.\
\- La comparación completa V0/V1/V2 correspondiente a RNF-10.\
\
No corrijas defectos preexistentes ajenos al piloto M-05.\
\
No declares equivalencia global a partir únicamente de las pruebas de los tres pilotos.\
\
No declares V1 completamente validada antes de ejecutar la fase 08.\
\
\## 18. Optimización del consumo de tokens\
\
\- No repitas las fases anteriores.\
\- No rediseñes la arquitectura MDD.\
\- No vuelvas a analizar los 41 diagramas completos.\
\- Inspecciona únicamente archivos relevantes.\
\- Reutiliza las 89 pruebas MDD existentes.\
\- Reutiliza las estrategias de aislamiento de las fases 05 y 06.\
\- Evita dependencias nuevas innecesarias.\
\- No utilices subagentes salvo necesidad técnica demostrada.\
\- Guarda logs extensos en archivos.\
\- Evita documentación redundante.\
\- Limita intentos repetitivos ante bloqueos.\
\- No amplíes el alcance.\
\
\## 19. Restricciones\
\
\- No modificar la interfaz visual.\
\- No modificar contratos públicos.\
\- No cambiar reglas comerciales.\
\- No alterar permanentemente la topología RabbitMQ.\
\- No debilitar controles de autorización.\
\- No eliminar mecanismos de recuperación.\
\- No modificar innecesariamente PostgreSQL.\
\- No modificar los pilotos M-01 y M-03.\
\- No editar manualmente código generado.\
\- No alterar los datos principales.\
\- No inventar pruebas ni evidencias.\
\- No realizar push ni merge a main.\
\- No comenzar la fase 08.\
\
\## 20. Criterios de aceptación\
\
La fase estará completada únicamente cuando:\
\
1\. Exista una línea base fiable del comportamiento arquitectónico original.\
2\. Los modelos PIM y PSM sean válidos.\
3\. Las transformaciones M2M y M2T funcionen.\
4\. Inventory utilice efectivamente el contrato generado.\
5\. Realtime utilice efectivamente el binding generado.\
6\. Ambos microservicios conserven su independencia.\
7\. Las pruebas anteriores y posteriores produzcan resultados equivalentes.\
8\. Los contratos y la topología canónica permanezcan compatibles.\
9\. El recorrido real Inventory → RabbitMQ → Realtime → Socket.IO esté comprobado.\
10\. Una mutación controlada demuestre que el modelo determina elementos arquitectónicos utilizados en ejecución.\
11\. Las pruebas MDD y específicas de ambos servicios estén aprobadas.\
12\. Lint, typecheck y builds estén aprobados.\
13\. Los otros pilotos permanezcan funcionales.\
14\. No existan regresiones comprobadas.\
15\. Los recursos principales de Docker permanezcan intactos.\
16\. Los artefactos canónicos estén actualizados.\
17\. La documentación y trazabilidad estén completas.\
\
Si algún criterio obligatorio está bloqueado, informa el estado real y conserva las evidencias obtenidas.\
\
\## 21. Entrega\
\
Al finalizar, presenta:\
\
\- Modelo arquitectónico integrado.\
\- Artefactos generados.\
\- Puntos de integración.\
\- Archivos modificados.\
\- Pruebas antes y después.\
\- Resultados de compatibilidad.\
\- Resultados del recorrido completo del evento.\
\- Resultados de RabbitMQ y Socket.IO.\
\- Resultados de la mutación arquitectónica.\
\- Estado de M-01 y M-03.\
\- Estado de los recursos Docker.\
\- Regresiones, limitaciones y bloqueos.\
\- Estado de Git.\
\- Preparación para la fase 08.\
\
Crea un commit local cuando los criterios de aceptación estén satisfechos.\
\
No incluyas modificaciones ajenas, secretos ni datos sensibles.\
\
No realices push ni merge.\
\
Ejecuta exclusivamente la fase 07.\
\
No avances a la fase 08 sin autorización.

````

## P-MDD-08 · Validación integral de V1

Se ejecutó el [encargo recibido de F08](evidencias/v1/prompt-recibido.md). El [informe de validación](VALIDACION_V1.md) identifica los árboles evaluados, sus resultados y el alcance pendiente.

| Ejecutor | Encargo durante F08 |
| --- | --- |
| Agente principal | Preservar V0 y el entorno principal, fijar la candidata, ejecutar suites locales e integración, investigar fallos MDD y documentar resultados por revisión. |
| Subagente `comparacion` | Revisar F01 y F04–F07. Comparar pruebas, consumidores, artefactos y archivos visuales entre V0 y la candidata. Cotejar los PIM LF/CRLF y reportar la cobertura histórica y RNF-09. |
| Subagente `principal` | Preparar la adaptación desechable de los runners `principal` y M-01, usando puertos 3106, 18026 y 28005, y verificar que el único cambio del caso V0 corresponda a la sincronización de Pick & Pack. |

Los dos subagentes trabajaron en revisión y preparación. El agente principal ejecutó las suites y todas las operaciones Docker.

## P-MDD-08-B · Resolución de bloqueos

El agente principal ejecutó el [encargo y su reanudación](evidencias/v1/cierre-08b/prompt-recibido.md). La ejecución fijó primero el árbol MDD de F08 y aisló los cambios de interfaz, pruebas y seguridad en mantenimiento local. El registro vincula los resultados a su revisión. [Ejecuciones](evidencias/v1/cierre-08b/ejecuciones.json).

## P-MDD-08-C · Corrección independiente de concurrencia

El [encargo recibido](evidencias/v1/cierre-08c/prompt-recibido.md) autorizó la corrección de cancelación y exigió reproducir primero el fallo con RabbitMQ y PostgreSQL reales. El agente principal preparó la prueba dirigida y registró el bloqueo del motor antes de modificar Inventory. [Ejecuciones](evidencias/v1/cierre-08c/ejecuciones.json).

El [encargo de reanudación](evidencias/v1/cierre-08c/prompt-reanudacion.md) informó el reinicio sin restablecer datos, pidió cotejar Docker y Git, vigilar el espacio y retomar la prueba real anterior a la corrección. El agente principal ejecutó la reanudación. [Registro](evidencias/v1/cierre-08c/reanudacion/ejecuciones.json).

## P-MDD-09 · Agente tester y casos formales

- [Prompt principal literal recibido](evidencias/f09/prompt-recibido.md), exportado del mensaje de usuario.
- [Prompt literal delegado a /root/tester](evidencias/f09/prompt-delegado.md).
- [Actividad y salida verificables del subagente](pruebas/INFORME_AGENTE_TESTER.md).

## P-MDD-10 · Simulación de perfiles

- [Encargo principal literal](evidencias/simulacion-usuarios/prompt-recibido.md).
- [Once prompts operativos utilizados por el agente principal](evidencias/simulacion-usuarios/prompts-perfiles.md).
- [Resultados y atribución real](pruebas/SIMULACION_USUARIOS.md).

## P-MDD-11 · Refactorización y V2 candidata

El agente principal ejecutó el encargo recibido con base F10 y el código productivo de V1 validada. Se conservaron el mensaje íntegro con formato Markdown, el diseño previo, los comandos, los códigos de salida y los resultados por revisión. [Encargo](evidencias/f11/prompt-recibido.md) · [Diseño previo](evidencias/f11/diseno-previo.md) · [Expediente](evidencias/f11/README.md)

## P-MDD-12 · Regresión y reanudación

El agente principal ejecutó el encargo de contraste integral. Tras la interrupción se cotejaron archivos, procesos, Docker, instalaciones y las últimas salidas de cada revisión. Se preservaron las campañas completas de V0/V1 y se reanudó V2 desde su imagen construida y las instalaciones confirmadas. [Encargo](evidencias/f12/prompt-recibido.md) · [Reanudación](evidencias/f12/prompt-reanudacion.md) · [Protocolo](evidencias/f12/PROTOCOLO.md)

## P-MDD-13 · Quality Gate y acta

El agente principal Codex ejecutó el encargo y realizó las comprobaciones, el cotejo de evidencias y el dictamen técnico. Sin delegación. El mensaje archivado corresponde al texto recibido, incluidos sus caracteres de escape. [Encargo literal](evidencias/f13/prompt-recibido.md) · [Actividad y resultados](evidencias/f13/README.md).

## P-MDD-13-B · Corrección de F09-CRM-01

El agente principal Codex ejecutó la corrección autorizada, reprodujo el defecto y reevaluó el Quality Gate. El archivo preserva el texto recibido y sus escapes. [Encargo literal](evidencias/f13/cierre-13b/prompt-recibido.md) · [Ejecuciones](evidencias/f13/cierre-13b/README.md).

## P-MDD-14 · Documentación académica final

El agente principal Codex ejecutó el encargo del 29 de noviembre de 2026 sin subagentes. El [mensaje recibido](evidencias/f14/prompt-recibido.md) conserva el texto completo y normaliza los escapes de presentación Markdown. La inspección de privacidad no requirió redacciones. [Bitácora](BITACORA.md#ejecución-mdd-14-01) · [Resultados](INFORME_FINAL.md)

## Índice de encargos ejecutados

| Fase | Encargos y registros | Ejecución documentada |
| --- | --- | --- |
| 00 | [Preparación](#p-mdd-00--preparación) · [Auditoría antecedente](#p-aud-01--auditoría-técnica-original) | Agente principal y alcance autorizado por el usuario. |
| 01 | [Línea base](#p-mdd-01--establecimiento-de-la-línea-base-v0) | Agente principal y runners aislados. |
| 02 | [Modelado](#p-mdd-02--modelado-funcional-estructural-y-arquitectónico) | Agente principal en el rol de modelado. |
| 03 | [Diseño](#p-mdd-03--diseño-de-la-infraestructura-mdd) | Agente principal en el rol de arquitectura. |
| 04 | [Generadores](#p-mdd-04--implementación-de-la-infraestructura-mdd) | Agente principal y comandos de validación. |
| 05 | [Pick & Pack](#p-mdd-05--integración-del-piloto-pick--pack) | Agente principal, caracterización, integración y reproductores. |
| 06 | [Inventory](#p-mdd-06--integración-del-piloto-estructural-de-inventory) | Agente principal y oráculos de persistencia y eventos. |
| 07 | [RabbitMQ y Realtime](#p-mdd-07--inventory-rabbitmq-y-realtime) | Agente principal, caracterización en imágenes, compatibilidad y mutación. [Bitácora](BITACORA.md#ejecución-mdd-07-01) |
| 08 | [Validación](#p-mdd-08--validación-integral-de-v1) | Principal ejecutó suites y Docker. Los subagentes reales `comparacion` y `principal` hicieron revisión y preparación, respectivamente. |
| 08-B | [Encargo y reanudación](#p-mdd-08-b--resolución-de-bloqueos) | Principal, con correcciones separadas de acuse y dependencias. |
| 08-C | [Corrección y reanudación](#p-mdd-08-c--corrección-independiente-de-concurrencia) | Usuario autorizó corregir el consumidor y reanudar. Principal reprodujo con broker y PostgreSQL. |
| 09 | [Encargo y delegación literal](#p-mdd-09--agente-tester-y-casos-formales) | `/root/tester` es un subagente real. El principal dirigió la campaña y verificó sus resultados con locks fijados. |
| 10 | [Encargo y once consignas](#p-mdd-10--simulación-de-perfiles) | Principal seleccionó y reconfirmó casos. Playwright en Chromium ejecutó las interacciones de los once perfiles ficticios. `8f1d44b` corrige el oráculo autorizado. |
| 11 | [Refactorización](#p-mdd-11--refactorización-y-v2-candidata) | Principal hizo caracterización previa, refactor y comparación. |
| 12 | [Regresión y reanudación](#p-mdd-12--regresión-y-reanudación) | Principal y scripts de campaña por revisión. |
| 13 | [Quality Gate y acta](#p-mdd-13--quality-gate-y-acta) | Principal y comprobaciones locales del control. |
| 13-B | [Corrección CRM](#p-mdd-13-b--corrección-de-f09-crm-01) | Usuario autorizó la corrección. Principal verificó ambas fronteras y reevaluó el criterio. |
| 14 | [Documentación](#p-mdd-14--documentación-académica-final) | Principal y cotejos de archivos, Git y Markdown. |

Los roles conceptuales ordenan actividades del agente principal, salvo delegaciones con evidencia de ejecución. Los scripts y perfiles simulados tienen sus propios resultados. Las decisiones de autorización, firma y entrega corresponden a las personas responsables. Los expedientes registran las sanitizaciones de evidencias donde aplican. [Decisiones](DECISIONES.md) · [Revisión de publicación](REVISION_PUBLICACION.md)

### Consignas ejecutadas en F10

- [USR-01 · Catálogo y acceso de visitante](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-01) · [USR-02 · Registro y confirmación](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-02) · [USR-03 · Compra de cliente activo](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-03) · [USR-04 · Límites de stock](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-04).
- [USR-05 · Venta física](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-05) · [USR-06 · Reabastecimiento](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-06) · [USR-07 · Preparación y despacho](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-07).
- [USR-08 · Repartidor asignado](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-08) · [USR-09 · Repartidor ajeno](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-09) · [USR-10 · Dashboard de administración](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-10) · [USR-11 · Restricciones y cierre de sesión](evidencias/simulacion-usuarios/prompts-perfiles.md#usr-11).

La [matriz por perfil](pruebas/SIMULACION_USUARIOS.md#matriz-de-resultados-por-perfil) vincula cada consigna con casos formales, efectos y capturas.

## P-MDD-15 · Auditoría técnica y académica final independiente

30 de noviembre de 2026. El [mensaje original](evidencias/f15/prompt-recibido.md) se recuperó de la entrada de usuario de esta sesión, conservando sus escapes de presentación. El principal llevó Git, CRM/CI, documentación, privacidad y dictámenes. Delegaciones literales de F15, con configuración heredada:

- `/root/modelos` — «Audita F15 UML, infraestructura MDD y tres pilotos (secciones 6-8). Ejecuta mdd:check primero, validate/test y verificaciones aisladas pertinentes. Escribe evidencia detallada reproducible en web/docs/mdd/evidencias/f15/modelos.md y logs sanitizados si procede. No cambies otros archivos ni hagas commit. Comunica hallazgos.» [Evidencia](evidencias/f15/modelos.md)
- `/root/pruebas` — «Audita F15 testing/agentes, F10, F11 y F12 (secciones 9–12) contra datos originales, código y git. Escribe evidencia reproducible en web/docs/mdd/evidencias/f15/pruebas.md con números recalculados y limitaciones. No tocar otros archivos ni commit. Comunica hallazgos.» [Evidencia](evidencias/f15/pruebas.md)

[Resultado de F15](AUDITORIA_FINAL.md)
