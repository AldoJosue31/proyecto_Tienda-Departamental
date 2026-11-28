<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Desarrollo Basado en Modelos

1. Lee [ESTADO_PROYECTO.md](docs/mdd/ESTADO_PROYECTO.md) antes de iniciar cada fase.
2. Reutiliza los análisis anteriores y evita repetirlos.
3. Inspecciona únicamente los archivos necesarios para la fase solicitada.
4. Conserva la apariencia visual y todas las funcionalidades existentes.
5. Conserva las tecnologías, los contratos, las reglas comerciales y los controles de seguridad.
6. Ejecuta pruebas destructivas únicamente en entornos aislados y desechables. Protege el entorno principal.
7. Registra solo resultados, agentes y evidencias verificables.
8. Registra los prompts realmente utilizados, los comandos, sus resultados y las decisiones en los documentos de coordinación.
9. Usa como máximo dos subagentes simultáneos y delega únicamente cuando aporte valor.
10. Ejecuta pruebas específicas durante el desarrollo y suites completas en los puntos de validación.
11. Requiere autorización explícita para hacer push, un merge definitivo o un despliegue.
12. Actualiza [ESTADO_PROYECTO.md](docs/mdd/ESTADO_PROYECTO.md) y [BITACORA.md](docs/mdd/BITACORA.md) al finalizar cada fase.
13. Guarda los logs extensos en archivos sanitizados con referencia en la bitácora y utiliza resúmenes concisos.
14. Ejecuta únicamente la fase solicitada.
