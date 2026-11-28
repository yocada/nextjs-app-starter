import { siteConfig } from './site-config';

export default function Home() {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-canvas px-6 py-16 text-ink sm:px-10 lg:px-16">
      <div aria-hidden="true" className="ambient-wash pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="ambient-glow pointer-events-none absolute" />

      <section aria-labelledby="starter-title" className="relative mx-auto w-full max-w-6xl">
        <p className="mb-8 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-brand uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-brand" />
          Starter · versión 1.0.0
        </p>

        <h1
          id="starter-title"
          className="max-w-4xl text-5xl leading-[1.08] font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl"
        >
          {siteConfig.name}
        </h1>

        <div className="mt-8 max-w-2xl border-l border-line pl-5 sm:mt-10 sm:pl-7">
          <p className="text-lg leading-8 text-muted sm:text-xl sm:leading-9">
            Una base tecnológica mínima y un punto de partida para nuevas aplicaciones web. Cada
            aplicación creada desde esta plantilla debe incorporar únicamente los módulos que
            necesite. No contiene decisiones de dominio, autenticación, persistencia ni
            integraciones.
          </p>
        </div>
      </section>
    </main>
  );
}
