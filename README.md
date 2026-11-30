# Plataforma Departamental

Aplicación de tienda departamental con catálogo, compras online, caja de venta física, inventario por sucursal, promociones, pedidos, entregas, CRM y reportes administrativos. Incluye cuentas con roles **ADMIN**, **EMPLOYEE** y **CUSTOMER**.

La interfaz usa Next.js 16 y React 19. El backend tiene diez microservicios NestJS detrás de Kong, bases PostgreSQL independientes, Redis, RabbitMQ y actualizaciones por Socket.IO. Consulta los [contratos y la arquitectura](docs/arquitectura.md) para los detalles técnicos.

[Consultar el proyecto académico MDD](#proyecto-académico-de-desarrollo-basado-en-modelos)

## Requisitos

- Git.
- Node.js **22.x** y npm para preparar la configuración local. Las imágenes Docker también usan Node 22.
- Docker Desktop iniciado, con Docker Compose v2; en Linux puede usarse Docker Engine con el plugin Compose.
- Conexión a internet para descargar dependencias e imágenes. Los mapas OpenStreetMap también necesitan conexión para cargar sus teselas.
- Puertos disponibles: **3000** (web), **8000** (API) y **18000** (bandeja de correo local).

## Instalación local con Docker Compose

### 1. Obtener el proyecto

```bash
git clone --branch develop --single-branch https://github.com/AldoJosue31/proyecto_Tienda-Departamental.git
cd proyecto_Tienda-Departamental
```

### 2. Crear la configuración privada

```bash
npm run setup:local
```

El comando crea `.env` a partir de [.env.example](.env.example), genera una contraseña independiente para cada base de datos y cuenta de demostración, y genera las llaves privadas que requieren los servicios. No necesita `npm install` ni modifica un `.env` existente.

Si ya tienes `.env`, conserva sus valores y compara las variables con `.env.example`; el asistente no completa ni cambia una instalación existente. Para configurar manualmente, copia el ejemplo, reemplaza todos los `replace_with_*` y completa las llaves privadas vacías con valores independientes. Las tres contraseñas `SEED_*_PASSWORD` deben tener al menos 12 caracteres.

`.env` es privado y está excluido de Git. Las claves de Google Maps son opcionales para el arranque.

### 3. Construir y arrancar

Ejecuta desde la raíz del repositorio:

```bash
docker compose -f compose.yaml -f compose.university.yaml config --quiet
docker compose -f compose.yaml -f compose.university.yaml up -d --build --wait --wait-timeout 300
docker compose -f compose.yaml -f compose.university.yaml ps
```

La primera construcción puede tardar varios minutos. Docker instala las dependencias, ejecuta las migraciones y crea las cuentas, productos e inventario de demostración. No necesitas instalar PostgreSQL, Redis o RabbitMQ en tu equipo.

| Servicio | Dirección |
| --- | --- |
| Aplicación e inicio de sesión | [http://localhost:3000/login](http://localhost:3000/login) |
| API Gateway / salud de Auth | [http://localhost:8000/health](http://localhost:8000/health) |
| Mailpit: correos de verificación, invitaciones y campañas | [http://localhost:18000](http://localhost:18000) |

`compose.university.yaml` añade Mailpit para capturar correos dentro del entorno local; los mensajes no se entregan a buzones externos. Se incluye en estos comandos para poder completar el registro y las invitaciones desde la interfaz.

## Credenciales y roles

Consulta las contraseñas generadas **en tu equipo**:

```bash
npm run credentials:local
```

| Rol | Correo | Contraseña en `.env` | Acceso principal |
| --- | --- | --- | --- |
| ADMIN | `admin@departamental.local` | `SEED_ADMIN_PASSWORD` | Dashboard, catálogo, inventario, promociones, empleados y CRM. |
| EMPLOYEE | `employee@departamental.local` | `SEED_EMPLOYEE_PASSWORD` | Caja, inventario operativo, preparación y reparto. |
| CUSTOMER | `customer@departamental.local` | `SEED_CUSTOMER_PASSWORD` | Catálogo, bolsa, compras y pedidos propios. |

No hay una contraseña universal publicada. El comando muestra únicamente las tres credenciales semilla de tu archivo local. Consulta [Acceso local](ACCESO_LOCAL.md) si ya existían cuentas en la base.

Los usuarios semilla se crean con `AUTH_RUN_SEED=true` y `AUTH_NODE_ENV=development`; ya vienen habilitados para esta instalación. El seed crea cuentas faltantes y **no cambia contraseñas existentes**. Cambiar `SEED_*_PASSWORD` después del primer arranque no cambia la contraseña guardada en PostgreSQL.

También puedes registrar un cliente desde el login y abrir su enlace de verificación en Mailpit. Un administrador invita empleados desde la pantalla de usuarios. Usa estas cuentas y los seeds solo en desarrollo local.

## Uso diario

Todos los comandos deben usar los mismos archivos Compose:

```bash
# Detener conservando contenedores y datos
docker compose -f compose.yaml -f compose.university.yaml stop

# Volver a iniciar con los datos existentes
docker compose -f compose.yaml -f compose.university.yaml up -d --wait --wait-timeout 300

# Consultar los últimos mensajes de los servicios
docker compose -f compose.yaml -f compose.university.yaml logs --tail=100

# Eliminar contenedores y redes conservando los volúmenes
docker compose -f compose.yaml -f compose.university.yaml down
```

Los datos se guardan en volúmenes Docker. **No añadas `-v` a `down` si quieres conservarlos.**

## Desarrollo de la interfaz

Primero levanta el backend con los comandos anteriores. Luego detén únicamente la web de Docker para liberar el puerto 3000 y ejecuta la UI en tu equipo:

```bash
docker compose -f compose.yaml -f compose.university.yaml stop aplicacion-web
npm ci
npm run dev
```

El servidor usa `GATEWAY_INTERNAL_URL=http://localhost:8000` desde `.env` para llegar al Gateway. Los servicios y sus bases continúan en Docker.

Para volver a la web de Docker, detén `npm run dev` con Ctrl+C y ejecuta:

```bash
docker compose -f compose.yaml -f compose.university.yaml up -d aplicacion-web
```

## Verificaciones de código

Después de `npm ci`:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Cada microservicio tiene sus propias dependencias y verificaciones. Por ejemplo:

```bash
npm ci --prefix services/auth-service
npm run typecheck --prefix services/auth-service
npm run lint --prefix services/auth-service
npm test --prefix services/auth-service
npm run build --prefix services/auth-service
```

La [configuración de GitHub Actions](.github/workflows/ci.yml) comprueba web, diez servicios e integración. Las pruebas de navegador y certificación usan un entorno aislado; no las ejecutes contra una base con información que quieras conservar. Consulta la [guía de entrega](docs/entrega-definitiva-fases-7-9.md).

## Problemas comunes

| Problema | Qué revisar |
| --- | --- |
| Docker no responde | Inicia Docker Desktop y comprueba `docker info`. |
| Compose pide una variable | Completa tu `.env` usando `.env.example`; `setup:local` conserva archivos existentes. |
| Puerto 3000 ocupado | Detén el otro servidor o cambia `WEB_HOST_PORT`, `APP_PUBLIC_ORIGIN` y `CORS_ALLOWED_ORIGIN` al mismo puerto en `.env`; vuelve a crear los contenedores con `up -d`. |
| Error de autenticación de PostgreSQL tras cambiar `.env` | Usa las contraseñas originales del volumen; editar el archivo no cambia usuarios de bases existentes. |
| Las credenciales semilla no funcionan | Comprueba `AUTH_RUN_SEED=true`, los logs de `servicio-autenticacion` y si esa cuenta ya existía con otra contraseña. |
| No llega el correo | Revisa Mailpit en el puerto 18000 y que hayas incluido `compose.university.yaml`. |
| Un servicio tarda o queda `unhealthy` | Consulta `ps` y `logs --tail=100 nombre-del-servicio`; corrige la causa y repite `up -d --wait --wait-timeout 300`. |

Las guías históricas pueden mencionar 3005, 3105 o imágenes locales congeladas. Una instalación nueva usa los archivos y puertos indicados aquí; los `compose.release*.yaml` requieren archivos de imágenes de una entrega anterior y no son necesarios para instalar desde el código.

## Archivos y documentación

- `src/` y `public/`: interfaz y recursos actuales.
- `services/`: microservicios, migraciones, seeds y pruebas de cada dominio.
- `infra/` y `compose*.yaml`: infraestructura local y configuraciones de integración/recuperación.
- `tests/`, `e2e/` y `scripts/`: pruebas activas y herramientas de desarrollo; las usa CI.
- [Documentación del proyecto](docs/README.md): especificación, entrega y evidencia conservada.
- [Arquitectura y contratos](docs/arquitectura.md): dominios, permisos y API.

Las versiones descartadas de documentos e imágenes pueden recuperarse desde el historial de Git. Los temporales de Office, cachés, dependencias, secretos y resultados locales de pruebas se excluyen mediante `.gitignore`.

## Proyecto académico de Desarrollo Basado en Modelos

Sobre la tienda departamental preexistente, el proyecto de la Facultad de Ciencias de la Computación de la BUAP integra tres pilotos. PIM JSON validados se transforman en PSM y luego en cuatro módulos TypeScript que consumen los microservicios.

| Piloto | Integración en el flujo real |
| --- | --- |
| [M-01 · Pick & Pack](docs/mdd/PILOTO_M01_PICK_PACK.md) | Logistics evalúa la política generada de estados y guardias para empaque, despacho y entrega. |
| [M-03 · Inventory](docs/mdd/PILOTO_M03_INVENTORY.md) | Inventory consume cálculos de existencia, predicado de bajo stock y límites de entrada generados. |
| [M-05 · RabbitMQ y Realtime](docs/mdd/PILOTO_M05_RABBITMQ_REALTIME.md) | Inventory publica con el contrato generado y Realtime configura el binding y proyecta la actualización autorizada por Socket.IO. |

Una vez publicada la entrega, clonar su rama y anotar el SHA antes de seguir la instalación local.

```bash
git clone --branch entrega/mdd-f15-publica --single-branch https://github.com/AldoJosue31/proyecto_Tienda-Departamental.git
cd proyecto_Tienda-Departamental
git rev-parse HEAD
```

Continuar en [Crear la configuración privada](#2-crear-la-configuración-privada). El comando de clonación de `develop` sigue disponible para la referencia habitual de la tienda. El [documento de procedencia](docs/mdd/PROCEDENCIA_ENTREGA_PUBLICA.md) vincula esta copia con las revisiones históricas y explica el acceso al expediente original.

Desde la raíz de la revisión académica, con Node.js 22:

```bash
npm ci
npm run mdd:validate
npm run mdd:check
npm run mdd:test
```

Después de editar un PIM en una copia de trabajo, ejecutar `npm run mdd:transform` y `npm run mdd:generate` en ese orden. Repetir `npm run mdd:check` para detectar deriva. Los [comandos y formatos](docs/mdd/INFRAESTRUCTURA_MDD.md) explican qué lee y escribe cada paso.

Las verificaciones habituales cubren web y microservicios. La [certificación integrada](docs/mdd/QUALITY_GATE.md) usa Docker y Chromium con fixtures aislados. El [workflow](.github/workflows/ci.yml) incorpora MDD y un agregador que exige éxito de web, servicios, integración y MDD. La [guía académica](docs/mdd/GUIA_DEMOSTRACION.md) contempla una demostración con la aplicación funcionando o con evidencia ya archivada.

| Documento | Contenido |
| --- | --- |
| [Informe académico final](docs/mdd/INFORME_FINAL.md) | Alcance, arquitectura, modelos, agentes, pruebas, refactorización y resultados. |
| [Índice de evidencias](docs/mdd/INDICE_EVIDENCIAS.md) | SHA, procedimientos, modelos, diagramas, capturas y resultados por fase. |
| [Trazabilidad](docs/mdd/MATRIZ_TRAZABILIDAD.md) y [prompts](docs/mdd/PROMPTS.md) | Requisitos, oráculos y encargos documentados. |
| [Acta vigente](docs/mdd/ACTA_CONTROL_CALIDAD.md#cierre-documental-de-certificación-remota-f15) | Dictamen, controles por revisión y autorización humana. |

**Certificación remota F15.** La ejecución `46386192113` aprobó 14/14 jobs y 14/14 controles integrados para `652828a58ecb65ae5a972205dad1b18832dbe939`. Hubo 30 minutos de estabilidad, 1.080 solicitudes HTTP 200, cero errores y p95 de 30 ms. El cierre documental se apoya en ese SHA. Los logs de CI acreditan 495 pruebas de paquetes, con 91 MDD repetidas en el job dedicado, y 15 Playwright de integración. Las 481 pruebas de F12 corresponden a V2 histórica. [GitHub Actions](https://github.com/AldoJosue31/proyecto_Tienda-Departamental/actions/runs/46386192113) · [Reportes y métricas](docs/mdd/evidencias/f15/cierre-remoto-46386192113/README.md)

**Dictámenes.** Preparación académica **LISTO CON OBSERVACIONES**, con diez criterios cumplidos y AC-10 y AC-12 parciales. Calidad técnica **BLOQUEADO POR FALTA DE EVIDENCIA** para las obligaciones abiertas de RNF-09 y RNF-10. Aprobación humana **PENDIENTE**. La guía conserva la modalidad documental para la exposición y el alcance pendiente de un ensayo integral en vivo desde una copia limpia. [Matriz académica](docs/mdd/MATRIZ_CUMPLIMIENTO.md#cierre-documental-de-certificación-remota-f15) · [Guía](docs/mdd/GUIA_DEMOSTRACION.md)
