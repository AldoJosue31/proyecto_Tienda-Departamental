# Auditoría de dependencias · Fase 08-B

La auditoría obligatoria pasó de **0/11 a 11/11** paquetes. El registro npm público devolvió metadatos y avisos. La consulta de conectividad respondió en 402 ms. Los once lockfiles de V0 y del punto de control MDD son idénticos. Una nueva auditoría de V0 obtuvo los mismos conteos de severidad que la candidata antes de mantenimiento. La salida 1 refleja hallazgos del grafo de producción. En mantenimiento también se cotejaron los paquetes instalados en disco con las versiones y rutas de sus lockfiles. [Inventario por paquete, aviso y ruta](auditoria.json) · [Versiones instaladas](versiones-instaladas.json).

| Entrada de producción | Tipo y paquetes | Antes → después | Hallazgo |
| --- | --- | --- | --- |
| Next.js | Directa en Web | 16.3.8 → 16.4.6 | El paquete agrupó nueve avisos de severidad máxima crítica. [Aviso de imágenes](https://github.com/advisories/GHSA-2464-fhr4-w9xw) · [Aviso de caché](https://github.com/advisories/GHSA-673q-mjm6-r5xr) · [Versión instalada](https://github.com/vercel/next.js/releases/tag/v16.4.6) |
| Zod | Directa en Web, usada también por MDD | 4.4.3 → 4.6.6 | Alto por consumo excesivo de memoria durante validación. [Aviso](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) |
| Adaptador NestJS Express | Directa en los diez servicios | 11.2.7 → 11.2.9 | npm propagó severidad alta desde dependencias del adaptador. Nest Core/Common conservaron 11.2.3 y Express conservó 5.2.1. |
| Body Parser | Transitiva en los diez servicios | 2.3.0 → 2.4.0 | Alto en procesamiento del cuerpo HTTP. [Aviso](https://github.com/advisories/GHSA-27r3-jxmh-p828) |
| Multer | Transitiva fijada por el adaptador NestJS | 2.4.0 → 2.5.0 | Alto en procesamiento multipart. [Aviso](https://github.com/advisories/GHSA-q7qp-rjg7-q26m) |
| qs | Transitiva en los diez servicios | 6.16.0 → 6.17.1 | Moderado en serialización. El aviso indica corrección a partir de 6.16.1. [Aviso](https://github.com/advisories/GHSA-6pq8-jhm2-2vcw) |
| Nodemailer | Directa en Notification | 10.1.0 → 10.1.4 | Tres avisos moderados en interpretación de destinatarios. [Aviso de comentarios](https://github.com/advisories/GHSA-8c8m-p3m8-cjg8) · [Aviso de grupos](https://github.com/advisories/GHSA-m943-m63m-w62w) · [Aviso de dirección](https://github.com/advisories/GHSA-85x2-q946-cp5h) |

El diagnóstico registra presencia en el grafo de producción. Web contiene rutas con Server Actions, uso de la API de imágenes y esquemas Zod en rutas y acciones. Express y su middleware forman parte de los servicios. Al revisar el código no aparecieron interceptores de carga Multer ni uso directo de la operación de serialización señalada por qs. La auditoría por sí sola no acredita que cada condición de un aviso sea alcanzable en el despliegue concreto.

La corrección usa la familia Next.js 16 y alinea @next/env y eslint-config-next con Next.js 16.4.6. React y Playwright conservan su revisión. NestJS 11.2.9 incorpora Multer 2.5.0 y mantiene el rango de pares NestJS 11. El cambio evita migrar a NestJS 12. Los lockfiles limitan el cambio a las entradas afectadas, sus paquetes de distribución y la rehidratación de dependencias WASM opcionales de Tailwind. El workflow, el comando obligatorio, el umbral y la exclusión preexistente de dependencias de desarrollo se conservan.

La consulta informativa con las dependencias de desarrollo incluidas devolvió 10 entradas en web, con una alta, y 13 en cada microservicio, con tres altas y dos críticas. El inventario indica las rutas y la marca de desarrollo por nodo. La auditoría obligatoria de producción registró cero hallazgos en los once paquetes. Las actualizaciones del tooling corresponden a una decisión de mantenimiento separada. [Informes y niveles](auditoria.json).
