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
