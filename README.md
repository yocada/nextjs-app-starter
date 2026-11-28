# DQS/Next.js Application Starter

Base tecnológica mínima para crear aplicaciones web independientes con Next.js. Esta plantilla contiene únicamente aquello que resulta útil antes de conocer el propósito de la aplicación; cada proyecto derivado incorpora solo los módulos que necesita.

La starter no establece decisiones de dominio, autenticación, persistencia ni integraciones. Es un punto de partida, no una dependencia compartida.

## Requisitos

- Node.js 26 LTS.
- npm 11 o compatible.

Se recomienda usar Node.js 26 LTS para mantener un entorno compatible con Next.js y las herramientas de desarrollo configuradas.

## Instalación y desarrollo

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en el navegador.

## Build de producción

```bash
npm run build
npm run start
```

## Scripts disponibles

| Comando                | Uso                                                     |
| ---------------------- | ------------------------------------------------------- |
| `npm run dev`          | Inicia Next.js en modo desarrollo.                      |
| `npm run build`        | Genera el build de producción.                          |
| `npm run start`        | Ejecuta el build de producción.                         |
| `npm run lint`         | Analiza el código con ESLint.                           |
| `npm run typecheck`    | Comprueba los tipos con TypeScript sin emitir archivos. |
| `npm run format`       | Aplica Prettier a los archivos del repositorio.         |
| `npm run format:check` | Comprueba el formato sin modificar archivos.            |
| `npm run test`         | Ejecuta los tests una vez con Vitest.                   |
| `npm run test:watch`   | Ejecuta Vitest en modo watch.                           |

## Estructura

```text
docs/
  TDD.md
src/
  app/
    globals.css
    layout.tsx
    page.tsx
    site-config.ts
tests/
  landing.test.tsx
  setup.ts
```

La aplicación App Router está en `src/app`. `site-config.ts` define el nombre, usado por la landing y los metadatos, y la descripción de los metadatos. Los tests se ubican en `tests/`. No se crean carpetas vacías: añade `src/components`, `src/lib` o `public` cuando exista contenido real que lo justifique.

## Crear una aplicación desde la plantilla

En GitHub, selecciona **Use this template** y crea un repositorio nuevo. Si administras esta plantilla, habilita **Template repository** en **Settings → General**.

Después de crear la aplicación:

1. Cambia el nombre y los metadatos del proyecto.
2. Sustituye la landing por la experiencia propia de la aplicación.
3. Adapta la identidad visual en `src/app/globals.css`.
4. Añade únicamente las dependencias necesarias para requisitos concretos.
5. Crea o actualiza el TDD específico de la aplicación, registrando la procedencia de la starter.
6. Elimina cualquier elemento de demostración que ya no sea necesario.

El repositorio derivado tiene historial y ciclo de vida independientes. Los cambios futuros a esta plantilla no se propagan automáticamente.

## Exclusiones

La starter no incluye autenticación ni autorización, persistencia o base de datos, APIs de negocio, integraciones externas, IA, estado global, arquitectura por capas, logging o telemetría externos, contenedores, infraestructura, CI/CD ni librerías de UI. Cada aplicación decide e incorpora solo lo que su propio alcance requiera.

## Diseño técnico

Consulta el [Technical Design Document](docs/TDD.md) para conocer la arquitectura, las convenciones, las decisiones técnicas y el enfoque de evolución de la plantilla.
