# Technical Design Document

## 1. Control documental

| Campo           | Valor                                                       |
| --------------- | ----------------------------------------------------------- |
| Nombre          | Technical Design Document — DQS/Next.js Application Starter |
| Solución        | DQS/Next.js Application Starter                             |
| Versión inicial | 1.0.0                                                       |
| Estado          | Inicial                                                     |
| Fecha           | 2026-11-28                                                  |

### Historial de versiones

| Versión | Fecha      | Estado  | Descripción                                                    |
| ------- | ---------- | ------- | -------------------------------------------------------------- |
| 1.0.0   | 2026-11-28 | Inicial | Definición de la starter genérica y su implementación inicial. |

## 2. Propósito

La starter proporciona una base tecnológica mínima para crear aplicaciones web independientes. No anticipa el problema de negocio ni impone una arquitectura que deba mantenerse cuando el repositorio se convierta en una aplicación concreta.

“La starter contiene únicamente aquello que debe existir antes de conocer el propósito de la aplicación que se va a construir.”

Cada aplicación derivada obtiene su propio repositorio, historial, dependencias, decisiones y ciclo de vida.

## 3. Alcance y responsabilidades

### Incluido

- Una landing en español servida por Next.js App Router.
- Diseño responsive con una identidad visual neutra y provisional, creada con CSS y Tailwind.
- Metadatos de página genéricos y documento declarado en español.
- TypeScript en modo estricto.
- ESLint, Prettier, Vitest y React Testing Library.
- Scripts npm, un archivo de ejemplo de variables de entorno sin variables, README y este TDD.

### Excluido

No se implementan autenticación ni autorización, usuarios o roles, persistencia, base de datos, APIs de negocio, integraciones, IA, estado global, arquitectura por capas, librería UI, logging externo, telemetría, internacionalización, feature flags, CI/CD, contenedores ni infraestructura.

### Responsabilidades

La starter ofrece el arranque local, la estructura mínima, la configuración de calidad y una landing de demostración reemplazable. No presta servicios en tiempo de ejecución a sus derivados ni propaga actualizaciones.

Cada aplicación es responsable de definir su dominio, experiencia, identidad, seguridad, configuración, dependencias, pruebas, tratamiento de errores y decisiones de despliegue. Debe mantener su propia documentación técnica.

## 4. Principios arquitectónicos

- **Neutralidad de dominio:** el código no representa procesos ni conceptos de una aplicación futura.
- **Independencia de proveedores:** no hay servicios, SDK ni recursos de terceros.
- **Minimalismo:** solo se mantiene estructura que soporta código o configuración existente.
- **Dependencias por necesidad:** cada paquete debe resolver una funcionalidad incluida y verificable.
- **Sin abstracciones prematuras:** no se añaden capas, contratos ni extensiones hipotéticas.
- **Evolución independiente:** los repositorios derivados toman sus propias decisiones y no reciben cambios automáticamente.
- **Punto de partida, no dependencia:** copiar la plantilla no genera una relación técnica con este repositorio.
- **Separación por procedencia:** la base universal pertenece a la starter; las funciones de producto pertenecen a cada aplicación; los candidatos reutilizables se evalúan sin incorporarlos automáticamente a la base.

## 5. Stack tecnológico

| Tecnología                       | Uso en la starter                                                   |
| -------------------------------- | ------------------------------------------------------------------- |
| Node.js 26 LTS y npm             | Runtime y gestión de paquetes reproducible para desarrollo y build. |
| Next.js 16 App Router            | Enrutamiento y renderizado de la única página.                      |
| React 19                         | Composición de la interfaz mediante un Server Component.            |
| TypeScript 5.9 strict            | Tipado estático de la aplicación y sus configuraciones.             |
| Tailwind CSS 4                   | Utilidades de maquetación; los tokens visuales se definen en CSS.   |
| ESLint 10 y `eslint-config-next` | Análisis estático y reglas recomendadas de Next.js.                 |
| Prettier 3                       | Formato consistente de código y documentación.                      |
| Vitest 5 y jsdom                 | Ejecución aislada de tests de componentes en un DOM simulado.       |
| React Testing Library            | Verificación de contenido y comportamiento accesible observable.    |

Las versiones instaladas concretas quedan fijadas en `package-lock.json`; `package.json` define los rangos de compatibilidad. El runtime soportado se acota a Node.js 26 LTS.

## 6. Arquitectura implementada

El punto de entrada `/` se resuelve en `src/app/page.tsx`. Next.js renderiza el Server Component; `src/app/layout.tsx` establece el documento español, los metadatos, el viewport y los estilos globales. `site-config.ts` define el nombre utilizado por la landing y los metadatos, así como la descripción de los metadatos. Tailwind procesa `globals.css` durante el build.

```mermaid
flowchart TD
    Browser[ navegador ] --> AppRouter[Next.js App Router]
    AppRouter --> Layout[src/app/layout.tsx]
    Layout --> Page[src/app/page.tsx]
    Layout --> Config[src/app/site-config.ts]
    Page --> Config[src/app/site-config.ts]
    Layout --> Styles[src/app/globals.css]
    Page --> HTML[HTML renderizado]
    Styles --> HTML
```

No hay endpoints, estado de cliente, servicios, persistencia, llamadas de red ni componentes compartidos. El diagrama representa exclusivamente los elementos actuales.

## 7. Estructura del repositorio

| Ruta       | Responsabilidad                                                                             |
| ---------- | ------------------------------------------------------------------------------------------- |
| `src/app/` | App Router: layout y landing, configuración de metadatos y estilos globales.                |
| `tests/`   | Tests de componentes y preparación del entorno Vitest.                                      |
| `docs/`    | Documentación técnica de la starter.                                                        |
| Raíz       | Manifiestos npm, herramientas de calidad, configuración del framework y ejemplo de entorno. |

No se mantienen directorios vacíos. `src/components/`, `src/lib/` y `public/` se crearán solo cuando exista un componente, utilidad o recurso real que corresponda a ellos. No se crean estructuras especulativas para necesidades futuras.

`AGENTS.md` es generado por Next.js durante `next dev` y orienta a agentes de código a consultar la documentación local de la versión instalada.

Next.js genera `next-env.d.ts`; el archivo se mantiene fuera del control de versiones y `npm run typecheck` ejecuta primero `next typegen` para preparar los tipos derivados del proyecto.

## 8. Convenciones

- **TypeScript:** `strict` permanece habilitado. El alias `@/*` apunta a `src/*`. No se aceptan `any`, directivas de supresión ni errores ignorados sin una justificación técnica concreta.
- **Nombres:** componentes React usan PascalCase; módulos y archivos de configuración usan nombres descriptivos en minúsculas. Las rutas siguen la convención del App Router.
- **Imports:** usar alias `@/` para módulos dentro de `src` y rutas relativas claras para imports locales cortos.
- **Componentes:** priorizar Server Components. Añadir `"use client"` únicamente cuando una capacidad interactiva de cliente lo requiera realmente.
- **Estilos:** Tailwind para composición y responsive; tokens CSS centrales para colores provisionales. Evitar estilos o dependencias visuales sin uso.
- **Tests:** todos los tests viven en `tests/`. Verifican contenido y resultados accesibles, no clases CSS ni detalles internos de implementación.
- **Formato:** Prettier es la fuente de formato; ESLint analiza el código.
- **Dependencias:** npm y su lockfile son la única gestión de paquetes. Justificar cada dependencia por una necesidad existente, revisar compatibilidad y evitar duplicar capacidades disponibles en el stack.

## 9. Diseño visual

La identidad de la landing es provisional y no representa una marca corporativa definitiva. No hay logotipo, imágenes, tipografías ni recursos externos inventados.

Los colores principales se centralizan como variables CSS en `src/app/globals.css`, en el bloque `:root`, identificado para sustituir la identidad visual. El fondo abstracto se genera localmente mediante gradientes CSS.

La composición usa anchos fluidos y breakpoints de Tailwind para móvil, tablet y escritorio. El contenido utiliza HTML semántico y texto con contraste suficiente. La landing no tiene controles interactivos; si se incorporaran, deberán contar con foco visible y operabilidad accesible.

## 10. Configuración

`.env.example` no define variables porque la starter no necesita configuración de entorno. Sirve como ubicación documental para las variables que cada aplicación requiera.

Nunca se versionan secretos ni valores reales. Una aplicación añade una variable solo cuando una funcionalidad la necesita y documenta su propósito y requisitos. La validación tipada se introduce cuando haya variables reales que validar, con una solución proporcionada a su complejidad; no se añade una librería de configuración anticipadamente.

## 11. Gestión de errores

La landing es contenido estático y no realiza operaciones susceptibles de fallar en tiempo de ejecución aparte del renderizado normal de Next.js. No existe una jerarquía propia de errores ni lógica de recuperación.

Cuando una aplicación incorpore APIs o integraciones deberá tratar los fallos en sus límites reales, reflejar resultados comprensibles para las personas usuarias y registrar detalles técnicos apropiados para esa aplicación. No se prescribe una abstracción antes de conocer esos límites.

## 12. Logging

La starter no implementa logging propio ni integra proveedores de telemetría. Cada aplicación decidirá si necesita logging estructurado, retención, métricas o un servicio como Application Insights y documentará la decisión en su propio TDD.

## 13. Testing

Vitest ejecuta los tests con jsdom; React Testing Library renderiza el componente. Los casos actuales comprueban que la landing se muestra, comunica su nombre y propósito de forma accesible y no invoca `fetch` durante el renderizado.

Los tests deben proteger resultados observables y requisitos de la aplicación. No deben verificar clases CSS exactas, estructura DOM incidental ni APIs internas sin relevancia de usuario. La starter no incorpora tests end-to-end ni persigue cobertura artificial.

```bash
npm run test
npm run test:watch
```

## 14. Seguridad

La starter no implementa autenticación ni autorización, no contiene secretos y no determina el modelo de seguridad de las aplicaciones derivadas.

Cada aplicación debe analizar su propio modelo de identidad, permisos, exposición de APIs, protección de datos, secretos y dependencias según sus requisitos y amenazas.

## 15. Uso como GitHub Template Repository

El repositorio puede habilitarse como plantilla en GitHub y utilizarse con **Use this template**. El nuevo repositorio tendrá un historial y ciclo de vida independientes; los cambios a esta starter no se propagan automáticamente.

Cada aplicación derivada debe registrar la procedencia, versión/tag y fecha de creación, además de las desviaciones iniciales. Puede copiar esta sección a su TDD:

| Campo                       | Valor                           |
| --------------------------- | ------------------------------- |
| Repositorio de origen       | `yocada/nextjs-app-starter`     |
| Versión o tag de la starter | `v1.0.0`                        |
| Fecha de creación           | `<AAAA-MM-DD>`                  |
| Desviaciones iniciales      | `<describir o indicar ninguna>` |

## 16. Clasificación de componentes

- **STARTER:** elemento universal y necesario antes de conocer el dominio; pertenece a la plantilla.
- **APPLICATION:** elemento específico de una aplicación; permanece en su repositorio.
- **REUSABLE CANDIDATE:** elemento con potencial de uso en otros contextos que aún no pertenece a la starter.

La reutilización una vez no promueve automáticamente un elemento a STARTER. Esa decisión requiere evidencia de universalidad, bajo acoplamiento y valor para nuevas aplicaciones.

## 17. Evolución y versionado

La starter utiliza versionado semántico:

- **Major:** cambios incompatibles en la base, sus convenciones o herramientas soportadas.
- **Minor:** capacidades universales nuevas y compatibles con el contrato anterior.
- **Patch:** correcciones y actualizaciones compatibles que no amplían materialmente el alcance.

Los tags y releases identifican las versiones usadas como origen de cada aplicación. Toda modificación debe mantener este TDD alineado con el código. Las decisiones arquitectónicas relevantes se registran en la tabla de decisiones y en el historial documental; no se introduce una infraestructura ADR independiente en esta versión.

## 18. Decisiones arquitectónicas

| Decisión                             | Justificación                                                                      | Alternativas descartadas                                           |
| ------------------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Repositorio independiente            | Cada aplicación conserva su propiedad, ciclo de vida y dependencias.               | Repositorio compartido o paquete runtime común.                    |
| GitHub Template Repository           | Permite iniciar repositorios autónomos a partir de la base.                        | Fork como relación de mantenimiento o sincronización automática.   |
| Next.js App Router                   | Proporciona el enrutamiento y renderizado mínimo de la landing.                    | Enrutador o framework adicional.                                   |
| TypeScript strict                    | Detecta errores de tipos y establece una base segura de mantenimiento.             | JavaScript o comprobación de tipos relajada.                       |
| Tailwind CSS                         | Resuelve composición responsive con utilidades y estilos locales.                  | Framework visual con componentes o dependencia de estilos remotos. |
| Sin librería UI                      | La landing no necesita componentes externos; evita decisiones visuales prematuras. | shadcn/ui, Material UI, Chakra UI, Ant Design u otra librería.     |
| Sin autenticación                    | La landing pública no requiere identidad ni permisos.                              | Incorporar un proveedor o flujo de autenticación sin requisito.    |
| Sin persistencia                     | No hay datos que almacenar.                                                        | Base de datos, ORM o almacenamiento simulado.                      |
| Sin integración cloud                | La landing no depende de servicios externos.                                       | SDK, APIs, telemetría o servicios de proveedor.                    |
| Sin CI/CD ni Docker                  | No son necesarios para una base local mínima ni se prescribe despliegue.           | Pipelines, contenedores e infraestructura anticipados.             |
| Sin arquitectura por capas prematura | Solo existe una página estática y no hay lógica de negocio que separar.            | Servicios, repositorios, DI, bus de eventos o capas artificiales.  |
