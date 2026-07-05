import { ArrowRight, Flame, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-neutral-950 pt-32 pb-24 md:pt-44 md:pb-36"
    >
      {/* Diagonal lime shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-1/4 top-0 h-full w-3/4 bg-gradient-to-br from-lime-400 to-lime-600 opacity-90 clip-diagonal-alt md:-right-1/3 md:w-2/3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-10 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(163,230,53,0.08),transparent_45%)]"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/40 bg-lime-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-lime-400">
            <Zap size={14} strokeWidth={3} />
            Mendoza, Argentina
          </span>

          <h1 className="mt-6 font-heading text-6xl leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
            ROMPÉ
            <br />
            TUS <span className="text-lime-400">LÍMITES</span>
          </h1>

          <p className="mt-6 max-w-lg font-body text-lg text-neutral-300 sm:text-xl">
            Entrená con los mejores coaches, en el gimnasio más completo de
            Mendoza. Musculación, funcional, spinning, CrossFit, yoga y
            boxeo — todo en un mismo lugar.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#planes"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime-400 px-8 py-4 text-base font-bold uppercase tracking-wide text-neutral-950 transition-all hover:bg-lime-300 hover:scale-105 active:scale-95"
            >
              Sumate ahora
              <ArrowRight
                size={20}
                strokeWidth={2.5}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#horarios"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-neutral-700 bg-neutral-950/50 px-8 py-4 text-base font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-all hover:border-lime-400 hover:text-lime-400 hover:scale-105 active:scale-95"
            >
              <Flame size={20} strokeWidth={2.5} />
              Clase de prueba gratis
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-neutral-800 pt-8">
            <div>
              <p className="font-heading text-3xl text-lime-400 sm:text-4xl">
                +1200
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-neutral-400 sm:text-sm">
                Socios activos
              </p>
            </div>
            <div>
              <p className="font-heading text-3xl text-lime-400 sm:text-4xl">
                6
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-neutral-400 sm:text-sm">
                Disciplinas
              </p>
            </div>
            <div>
              <p className="font-heading text-3xl text-lime-400 sm:text-4xl">
                12h
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-neutral-400 sm:text-sm">
                Abierto por día
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
