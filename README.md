# Tienda departamental

**Plataforma omnicanal y proyecto académico de Desarrollo Basado en Modelos (MDD).** Integra comercio electrónico, venta física, inventario por sucursal y operación de entregas sobre diez microservicios.

Benemérita Universidad Autónoma de Puebla · Facultad de Ciencias de la Computación

![Del modelo al servicio. Tres pilotos conectan reglas de negocio con código TypeScript que se ejecuta en los microservicios.](docs/assets/readme/portada-mdd.svg)

**Next.js · React · NestJS · Kong · PostgreSQL · RabbitMQ**

[Entrega académica](#entrega-académica) · [Galería](#galería-de-la-aplicación) · [Arquitectura](#arquitectura-del-sistema) · [MDD](#desarrollo-basado-en-modelos) · [Calidad](#control-de-calidad) · [Instalación](#instalación-local)

## Entrega académica

Empieza por el [informe final](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/INFORME_FINAL.md) o abre la [rama pública `entrega/mdd-f15-publica`](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/entrega/mdd-f15-publica). El expediente se puede consultar en GitHub desde el [cierre documental `72681cf`](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/commit/72681cf82e2f8bde30d1c23032ff90181f25c373).

| Qué consultar | Acceso directo |
| --- | --- |
| Modelado y generación | [Documentación MDD](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/ARQUITECTURA_MDD.md) · [41 diagramas UML](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/models/uml/README.md) |
| Pruebas y proceso de trabajo | [Índice de evidencias](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/INDICE_EVIDENCIAS.md) · [Prompts y agentes](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/PROMPTS.md) |
| Auditoría y certificación | [Acta de calidad](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) · [Ejecución exitosa en GitHub Actions](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113) |
| Demostración | [Guía de demostración y defensa](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/GUIA_DEMOSTRACION.md) |

El paquete descargable está en preparación, pendiente de confirmación de datos académicos y autorización de distribución.

## Resumen del proyecto

Una tienda que vende por internet y en caja necesita coordinar el stock, el precio aplicado, el pedido y la entrega. La plataforma concentra esos recorridos y asigna las operaciones a tres roles. `CUSTOMER` consulta el catálogo, compra y sigue sus propios pedidos. `EMPLOYEE` registra ventas y opera inventario, preparación y reparto según sus permisos. `ADMIN` administra catálogo, promociones, usuarios y CRM, y consulta indicadores por sucursal.

El objetivo académico fue expresar reglas seleccionadas como modelos verificables y comprobar que el TypeScript generado interviene en tres flujos reales. El trabajo relaciona requisitos, UML, código, pruebas de mutación, regresión y un acta de calidad. [Objetivos y alcance](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/INFORME_FINAL.md#7-alcance)

## Galería de la aplicación

Capturas reales de la campaña de simulación F10 sobre V1, con datos sintéticos. Cada imagen abre la evidencia a tamaño completo. [Resultados por perfil](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/pruebas/SIMULACION_USUARIOS.md#matriz-de-resultados-por-perfil)

<table>
  <thead>
    <tr>
      <th scope="col">Catálogo · USR-01</th>
      <th scope="col">Dashboard · USR-10</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td width="50%" valign="top"><a href="https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/simulacion-usuarios/USR-01/vista.png"><img src="https://raw.githubusercontent.com/AldoJosue31/proyecto_Tienda-Departamental/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/simulacion-usuarios/USR-01/vista.png" width="100%" alt="Catálogo con selector de talla, color y material"></a></td>
      <td width="50%" valign="top"><a href="https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/simulacion-usuarios/USR-10/vista.png"><img src="https://raw.githubusercontent.com/AldoJosue31/proyecto_Tienda-Departamental/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/simulacion-usuarios/USR-10/vista.png" width="100%" alt="Dashboard administrativo con indicadores de ventas y existencias"></a></td>
    </tr>
    <tr>
      <th scope="col">Inventario · USR-06</th>
      <th scope="col">Pick &amp; Pack · USR-07</th>
    </tr>
    <tr>
      <td valign="top"><a href="https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/simulacion-usuarios/USR-06/reabastecimiento.png"><img src="https://raw.githubusercontent.com/AldoJosue31/proyecto_Tienda-Departamental/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/simulacion-usuarios/USR-06/reabastecimiento.png" width="100%" alt="Pantalla de reabastecimiento con saldo por variante y formulario de movimiento"></a></td>
      <td valign="top"><a href="https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/simulacion-usuarios/USR-07/vista.png"><img src="https://raw.githubusercontent.com/AldoJosue31/proyecto_Tienda-Departamental/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/simulacion-usuarios/USR-07/vista.png" width="100%" alt="Tablero de operación con tarjetas de pedidos e historial de un envío sintético"></a></td>
    </tr>
  </tbody>
</table>

[Detalle de pedido · USR-03](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/simulacion-usuarios/USR-03/vista.png) · [Punto de venta · USR-05](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/simulacion-usuarios/USR-05/vista.png) · [Historial CRM · entrega histórica de octubre de 2026](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/screenshots/principal-crm-history-desktop.png)

## Funcionalidades principales

| Dominio | Operaciones |
| --- | --- |
| Comercio | Catálogo de productos y variantes, búsqueda, bolsa, promociones, cotización y compra en línea. |
| Venta e inventario | Tickets de caja, stock por sucursal, movimientos, reservas y alertas de reabastecimiento. |
| Pedidos y logística | Confirmación y consulta, preparación Pick & Pack, asignación, despacho y seguimiento de entregas. |
| Clientes y comunicación | Historial de compras, segmentación CRM, campañas de cupones y notificaciones. |
| Administración | Alta y gestión de cuentas, control de acceso por rol, ventas por sucursal e indicadores de inventario con actualizaciones en tiempo real. |

## Arquitectura del sistema

![Arquitectura. El navegador usa Next.js y Kong para HTTP. Diez servicios NestJS usan PostgreSQL por dominio, Catalog usa Redis y RabbitMQ distribuye eventos. Realtime publica actualizaciones al navegador por Socket.IO mediante Kong.](docs/assets/readme/arquitectura.svg)

- **Solicitud y respuesta.** Next.js y React sirven la interfaz. Next.js consulta a los microservicios por HTTP a través de Kong. Los servicios también usan APIs internas para operaciones como cotizar y reservar stock.
- **Propiedad de datos.** PostgreSQL conserva bases independientes para los dominios que requieren persistencia. Catalog usa Redis como caché.
- **Eventos y tiempo real.** Los productores registran eventos en un outbox transaccional y los publican en RabbitMQ. Los consumidores actualizan proyecciones de logística, CRM y analítica según el evento. Realtime envía cambios de inventario y seguimiento al navegador por Socket.IO a través de Kong.
- **Entorno reproducible.** Docker Compose reúne la web, el gateway, los servicios y sus dependencias de infraestructura para desarrollo y pruebas aisladas.

[Arquitectura y contratos](docs/arquitectura.md) · [UML de componentes](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/models/uml/componentes/ARQ-01-componentes.puml) · [UML de eventos](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/models/uml/eventos/EVT-01-arquitectura-de-eventos.puml) · [UML de despliegue](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/models/uml/despliegue/DEP-01-docker-compose.puml)

## Tecnologías

Las versiones específicas de paquetes corresponden al lockfile de la [revisión certificada `652828a`](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/commit/652828a58ecb65ae5a972205dad1b18832dbe939).

| Área | Herramientas |
| --- | --- |
| Frontend | Next.js 16.4.6, React 19.2.8 y TypeScript 5.9.3. |
| Backend | Node.js 22, diez servicios NestJS 11 y Socket.IO 4.8.3 para tiempo real. |
| Persistencia | PostgreSQL 16 y Redis 7. |
| Mensajería | RabbitMQ 4 y outbox transaccional. |
| Infraestructura | Kong 3.9, Docker y Docker Compose v2. Mailpit en el entorno universitario local. |
| Modelado | UML con fuentes PlantUML y diagramas Mermaid. Modelos PIM y PSM en JSON, validados con Zod 4.6.6. |
| Testing | Vitest 4.1.11 en la raíz y 3.2.7 en Realtime, Node Test Runner y Playwright 1.58.2. |
| CI/CD | GitHub Actions para verificación por paquetes, integración, MDD y agregación del Quality Gate académico. |

[Lockfile web](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/package-lock.json) · [Lockfile Realtime](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/services/realtime-service/package-lock.json) · [Compose](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/compose.yaml) · [Dockerfile de Kong](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/infra/kong/Dockerfile)

## Desarrollo Basado en Modelos

**PIM → M2M → PSM → M2T → TypeScript generado → Microservicios**

El **PIM** describe reglas independientes de plataforma. Tres metamodelos TypeScript/Zod validan la estructura, las referencias y la semántica. **M2M** deriva un **PSM** con decisiones de plataforma y trazas hacia el modelo. **M2T** valida ese PSM y emite módulos TypeScript que importan los adaptadores existentes. El alcance de la generación se concentra en los tres pilotos.

| Piloto | Código integrado | Evidencia |
| --- | --- | --- |
| **M-01 · Pick & Pack** | Política de estados, transiciones y guardias en Logistics. | [Ficha](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/PILOTO_M01_PICK_PACK.md) · [Integración y mutación F05](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/f05/README.md) |
| **M-03 · Inventory** | Reglas de cantidad disponible, umbral y límites de entrada en Inventory. | [Ficha](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/PILOTO_M03_INVENTORY.md) · [Contraste SQL y TypeScript F06](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/f06/README.md) |
| **M-05 · RabbitMQ y Realtime** | Contrato de stock en Inventory y topología de suscripción en Realtime. | [Ficha](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/PILOTO_M05_RABBITMQ_REALTIME.md) · [Entrega y mutación F07](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/f07/README.md) |

La generación canónica produce los mismos bytes para las mismas entradas. `mdd:check` compara dos derivaciones y detecta archivos faltantes, modificados o extra. Las mutaciones controladas cambiaron resultados observables en HTTP, en el outbox de stock y en la suscripción RabbitMQ. [Infraestructura MDD y controles de deriva](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/INFRAESTRUCTURA_MDD.md)

## Resultados cuantitativos

| Alcance | Resultados |
| --- | --- |
| Trabajo académico F00–F15 | **16 fases**, **41 diagramas UML**, **3 pilotos**, **3 metamodelos**, **6 transformaciones** (3 M2M y 3 M2T), **4 módulos TypeScript** generados y **5 comandos MDD**. |
| Campaña de simulación F10 | **11 perfiles** de usuario simulados con datos sintéticos. |
| Suites de paquetes en CI remoto | **495 pruebas aprobadas**, incluidas **91 MDD** que se volvieron a ejecutar en el job especializado. |
| Integración y orquestación remotas | **15/15 casos Playwright**, **14/14 controles integrados** y **14/14 jobs de GitHub Actions**. |
| Ensayo aislado de estabilidad en CI | **30 minutos**, **1.080 respuestas HTTP 200**, **0 errores** y **30 ms p95** de lectura. |
| Inventario visible en el Dashboard | **1.921 ms p95** desde el inicio de la venta hasta el saldo visible, medido en **12 ventas sintéticas** en CI. |

Las cifras remotas corresponden a `652828a`. La regresión local F12 de V2 registró por separado **481/481 pruebas de paquetes** y **13/13 pasos**, con el ensayo de estabilidad omitido en esa corrida. Los jobs, los controles, los casos de navegador y las solicitudes tienen denominadores propios. Los tiempos de CI describen el escenario aislado y su carga de prueba. [Resultados del informe](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/INFORME_FINAL.md#24-resultados-cuantitativos) · [Métricas y alcance del runner](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/f15/cierre-remoto-46386192113/README.md) · [Regresión histórica](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/RESULTADOS_REGRESION.md)

## Inteligencia artificial y proceso de ingeniería

Codex apoyó el análisis, modelado, automatización, integración y documentación. El expediente registra delegaciones reales, incluido el agente tester de F09, que diseñó casos y contrastó resultados. Los 11 perfiles de F10 fueron usuarios ficticios reproducidos por guiones. El trabajo incluyó una refactorización acotada de Logistics, regresión entre revisiones y verificación de efectos en HTTP, PostgreSQL y RabbitMQ. La supervisión, las autorizaciones y la aprobación de la entrega corresponden al responsable humano. [Prompts y atribución](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/PROMPTS.md) · [Informe del tester](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/pruebas/INFORME_AGENTE_TESTER.md) · [Simulación](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/pruebas/SIMULACION_USUARIOS.md)

## Control de calidad

**[Ver la certificación exitosa en GitHub Actions](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113)** · 30 de noviembre de 2026 · Rama `entrega/mdd-f15-publica` · SHA `652828a58ecb65ae5a972205dad1b18832dbe939`.

El Quality Gate académico consolidó los resultados de web, servicios, integración y MDD. El cierre documental `72681cf` es hijo directo del SHA certificado y conserva su contenido funcional. [Expediente remoto](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/f15/cierre-remoto-46386192113/README.md) · [Acta vigente](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15)

| Evaluación | Dictamen |
| --- | --- |
| Quality Gate automatizado | **APROBADO** |
| Preparación académica | **LISTO CON OBSERVACIONES** |
| Calidad técnica integral del producto | **BLOQUEADO POR FALTA DE EVIDENCIA** |
| Aprobación humana | **PENDIENTE** |

**AC-10 y AC-12 son parciales.** Siguen pendientes la aprobación humana, el cierre de controles obligatorios y el ensayo integral de instalación y demostración desde una copia limpia. **RNF-09 y RNF-10 son parciales.** Queda por acreditar disponibilidad sostenida, retención y recuperación coordinada, además de ampliar la cobertura de dispositivos y estados de la regresión visual. El expediente conserva la observación de concurrencia en Pick & Pack. [Matriz de cumplimiento](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/MATRIZ_CUMPLIMIENTO.md) · [Matriz de calidad](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/MATRIZ_CONTROL_CALIDAD.md)

## Documentación académica

| Entregable | Consulta |
| --- | --- |
| Informe final | [Memoria académica](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/INFORME_FINAL.md) |
| Diagramas UML | [Catálogo y fuentes editables](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/models/uml/README.md) |
| Metamodelos, PIM y PSM | [Metamodelos](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/72681cf82e2f8bde30d1c23032ff90181f25c373/models/metamodels) · [PIM](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/72681cf82e2f8bde30d1c23032ff90181f25c373/models/pim) · [PSM](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/72681cf82e2f8bde30d1c23032ff90181f25c373/models/psm) |
| Transformaciones | [Arquitectura MDD](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/ARQUITECTURA_MDD.md) · [Fuentes M2M y M2T](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/72681cf82e2f8bde30d1c23032ff90181f25c373/models/transformations) |
| Pruebas y escenarios | [Plan](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/pruebas/PLAN_PRUEBAS.md) · [Catálogo de casos](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/pruebas/CATALOGO_CASOS_PRUEBA.md) · [Simulación](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/pruebas/SIMULACION_USUARIOS.md) |
| Evidencias | [Índice general](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/INDICE_EVIDENCIAS.md) · [Certificación remota y reportes](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/evidencias/f15/cierre-remoto-46386192113/README.md) |
| Prompts y agentes | [Registro de prompts](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/PROMPTS.md) · [Informe del agente tester](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/pruebas/INFORME_AGENTE_TESTER.md) |
| Auditoría | [Auditoría final](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/AUDITORIA_FINAL.md) · [Procedencia de la entrega pública](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/PROCEDENCIA_ENTREGA_PUBLICA.md) |
| Matrices | [Cumplimiento](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/MATRIZ_CUMPLIMIENTO.md) · [Trazabilidad](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/MATRIZ_TRAZABILIDAD.md) · [Control de calidad](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/MATRIZ_CONTROL_CALIDAD.md) |
| Acta de calidad | [Cierre de certificación remota](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) |
| Guía de demostración | [Protocolo para la evaluación](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/docs/mdd/GUIA_DEMOSTRACION.md) |

## Instalación local

Para evaluar MDD, clona la entrega académica. `main` conserva la línea base funcional original y `develop` es una rama anterior de desarrollo. La certificación remota cubrió el entorno de CI. La demostración integral desde una copia limpia sigue pendiente.

Necesitas Git, Node.js **22.x** con npm, Docker Compose v2 con Docker activo, acceso a internet y los puertos locales **3000**, **8000** y **18000** disponibles.

### 1. Obtener y registrar la revisión

```bash
git clone --branch entrega/mdd-f15-publica --single-branch https://github.com/AldoJosue31/proyecto_Tienda-Departamental.git
cd proyecto_Tienda-Departamental
git rev-parse HEAD
```

Registra el SHA completo con tu evidencia. Para reproducir el cierre de este README puedes fijar `git checkout --detach 72681cf82e2f8bde30d1c23032ff90181f25c373` y volver a registrar `HEAD`.

### 2. Preparar la configuración local

```bash
npm run setup:local
```

El comando toma [`.env.example`](.env.example) como plantilla y crea secretos independientes y credenciales de demostración. Puede ejecutarse antes de instalar dependencias y conserva cualquier `.env` existente. Si configuras a mano, completa los valores `replace_with_*` y las llaves privadas. Usa al menos 12 caracteres en cada contraseña `SEED_*_PASSWORD`. Conserva `.env` fuera del control de versiones. Las claves de Google Maps son opcionales para el arranque.

### 3. Arrancar el entorno universitario

```bash
docker compose -f compose.yaml -f compose.university.yaml config --quiet
docker compose -f compose.yaml -f compose.university.yaml up -d --build --wait --wait-timeout 300
docker compose -f compose.yaml -f compose.university.yaml ps
```

Compose instala dependencias en las imágenes, aplica migraciones y prepara datos de demostración cuando corresponde. Accede a la web en `http://localhost:3000/login`, al estado del gateway en `http://localhost:8000/health` y a Mailpit en `http://localhost:18000`. Mailpit captura localmente los correos de verificación y las invitaciones.

Usa `npm run credentials:local` para consultar en tu equipo las cuentas de demostración `ADMIN`, `EMPLOYEE` y `CUSTOMER`. El seed crea cuentas faltantes con `AUTH_RUN_SEED=true` y `AUTH_NODE_ENV=development`. Las contraseñas de las cuentas ya persistidas se conservan. El cliente puede registrarse por la web y verificar su cuenta en Mailpit. Un administrador puede invitar al personal desde Usuarios. [Acceso local y cuentas existentes](ACCESO_LOCAL.md)

<details>
<summary>Mantenimiento local, desarrollo de la web y diagnóstico</summary>

Usa el mismo par de archivos Compose para detener y reanudar el entorno.

```bash
docker compose -f compose.yaml -f compose.university.yaml stop
docker compose -f compose.yaml -f compose.university.yaml up -d --wait --wait-timeout 300
docker compose -f compose.yaml -f compose.university.yaml logs --tail=100
```

`docker compose -f compose.yaml -f compose.university.yaml down` retira contenedores y redes. Omite `-v` para conservar los volúmenes.

Para desarrollar la web fuera de Docker con los servicios activos, detén solo `aplicacion-web`, instala con `npm ci` y ejecuta `npm run dev`. Configura `GATEWAY_INTERNAL_URL=http://localhost:8000` en `.env`. Para volver a la web en Docker, finaliza el servidor local y ejecuta `docker compose -f compose.yaml -f compose.university.yaml up -d aplicacion-web`.

Desde la raíz, tras `npm ci`, están disponibles `npm run lint`, `npm run typecheck`, `npm test` y `npm run build`. Los servicios se verifican desde sus propios paquetes. Por ejemplo, `npm ci --prefix services/auth-service` y `npm test --prefix services/auth-service`. Ejecuta las pruebas de integración y navegador en un entorno desechable. [Workflow de la entrega académica](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/blob/72681cf82e2f8bde30d1c23032ff90181f25c373/.github/workflows/ci.yml)

| Síntoma | Comprobación |
| --- | --- |
| Docker no responde | Inicia el motor y comprueba `docker info`. |
| Compose pide una variable | Compara tu `.env` con `.env.example`. |
| Puerto web ocupado | Libera el puerto o ajusta `WEB_HOST_PORT`, `APP_PUBLIC_ORIGIN` y `CORS_ALLOWED_ORIGIN` para que coincidan y recrea el servicio. |
| Fallo de acceso a una base existente | Usa las credenciales originales del volumen. Editar `.env` no cambia usuarios persistidos de PostgreSQL. |
| No llegan correos | Verifica el overlay `compose.university.yaml` y Mailpit en el puerto 18000. |
| Servicio en estado `unhealthy` | Revisa `ps` y `logs --tail=100 <servicio>` antes de volver a arrancar. |

Los archivos `compose.release*.yaml` corresponden a entregas históricas que requieren imágenes archivadas. Para una instalación desde código usa `compose.yaml` y `compose.university.yaml`.

</details>

## Comandos MDD

Ejecuta `npm ci` y estos comandos desde la raíz de la **revisión académica**. Los scripts MDD pertenecen a esa rama.

| Comando | Resultado |
| --- | --- |
| `npm run mdd:validate` | Valida los tres PIM y los PSM conocidos que estén presentes. |
| `npm run mdd:transform` | Escribe tres PSM a partir de los PIM mediante M2M. |
| `npm run mdd:generate` | Emite cuatro módulos TypeScript a partir de los PSM mediante M2T. |
| `npm run mdd:check` | Deriva las siete salidas dos veces en memoria y compara bytes e inventario con el contenido versionado. |
| `npm run mdd:test` | Ejecuta la suite Vitest de MDD y su comprobación de tipos. |

[Implementación del CLI](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/72681cf82e2f8bde30d1c23032ff90181f25c373/scripts/mdd) · [Pruebas MDD](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/72681cf82e2f8bde30d1c23032ff90181f25c373/tests/mdd)

## Organización del repositorio

```text
.
├── .github/workflows/   Verificaciones de GitHub Actions
├── compose*.yaml        Entornos Compose
├── docs/                Arquitectura, guías y evidencias
├── e2e/                 Pruebas de navegador
├── infra/               Gateway y soporte de infraestructura
├── public/              Recursos de la interfaz y del catálogo
├── scripts/             Herramientas locales e integración
├── services/            Diez microservicios NestJS
├── src/                 Interfaz web y capa de servidor Next.js
└── tests/               Pruebas web y de integración
```

La entrega académica añade `models/{uml,metamodels,pim,psm,transformations}/`, `scripts/mdd/`, `tests/mdd/` y `docs/mdd/`. Los módulos generados viven en `src/generated/` dentro de Logistics, Inventory y Realtime. [Árbol académico](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/72681cf82e2f8bde30d1c23032ff90181f25c373)

## Versiones y ramas

| Rama | Función |
| --- | --- |
| [`main`](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/main) | Rama predeterminada y referencia del sistema original. Su línea base funcional es [`fc297e3`](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/commit/fc297e3c514cd2f0134bfc637f2a018aa6565f75). |
| [`develop`](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/develop) | Línea de desarrollo anterior del sistema. |
| [`feature/desarrollo-basado-en-modelos`](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/feature/desarrollo-basado-en-modelos) | Antecedente público del trabajo MDD y base de la rama de distribución. |
| [`entrega/mdd-f15-publica`](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/tree/entrega/mdd-f15-publica) | Entrega académica definitiva por rama. [`652828a`](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/commit/652828a58ecb65ae5a972205dad1b18832dbe939) es la revisión de software certificada y [`72681cf`](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/commit/72681cf82e2f8bde30d1c23032ff90181f25c373) fija el cierre documental. |

## Autoría y contexto académico

**Aldo Josue Garcia** · Benemérita Universidad Autónoma de Puebla, Facultad de Ciencias de la Computación. Proyecto académico de Desarrollo Basado en Modelos. [Perfil público del autor](https://github.com/AldoJosue31)

La entrega permite seguir una regla desde su requisito y su modelo hasta el código que ejecuta la aplicación, las pruebas que verifican su comportamiento y las observaciones que quedan abiertas para evaluación.
