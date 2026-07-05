import { Wrench, Hammer, Bolt, ArrowRight, PhoneCall } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-slate-900 text-white"
    >
      <div className="diagonal-stripes absolute inset-0 opacity-40" />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-600/20 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-orange-600/20 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center gap-10 px-4 py-16 sm:px-6 md:flex-row md:py-24 lg:px-8">
        <div className="w-full text-center md:w-1/2 md:text-left animate-fade-in-up">
          <span className="inline-block rounded-full bg-amber-600/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-400 ring-1 ring-amber-600/40">
            Más de 30 años en Mendoza
          </span>
          <h1 className="mt-5 font-heading text-4xl font-bold uppercase leading-tight tracking-tight text-shadow sm:text-5xl lg:text-6xl">
            Todo para <span className="text-amber-500">tu obra</span> y tu
            hogar
          </h1>
          <p className="mt-5 max-w-xl text-base text-slate-300 sm:text-lg md:mx-0 mx-auto">
            Desde 1990 acompañamos a familias, maestros mayores de obra y
            profesionales de Mendoza con herramientas, materiales eléctricos,
            plomería, pinturas y tornillería de calidad. Atención de
            confianza, stock permanente y los mejores precios de la zona.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#productos"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-600 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-amber-900/30 transition-all hover:bg-amber-500 hover:shadow-amber-800/40"
            >
              Ver catálogo
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#cotizador"
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-slate-600 bg-transparent px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all hover:border-amber-500 hover:text-amber-400"
            >
              <PhoneCall className="h-4 w-4" />
              Pedir cotización
            </a>
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center md:w-1/2">
          <div className="relative grid h-64 w-64 grid-cols-2 grid-rows-2 gap-4 sm:h-80 sm:w-80">
            <div className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-xl shadow-amber-900/40 transition-transform hover:scale-105">
              <Hammer className="h-14 w-14 text-white sm:h-16 sm:w-16" />
            </div>
            <div className="mt-8 flex items-center justify-center rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 shadow-xl ring-1 ring-slate-600 transition-transform hover:scale-105">
              <Wrench className="h-14 w-14 text-amber-500 sm:h-16 sm:w-16" />
            </div>
            <div className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-zinc-500 to-zinc-700 shadow-xl transition-transform hover:scale-105">
              <Bolt className="h-14 w-14 text-white sm:h-16 sm:w-16" />
            </div>
            <div className="mt-8 flex items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-600 shadow-xl transition-transform hover:scale-105">
              <span className="font-heading text-3xl font-bold text-slate-900 sm:text-4xl">
                #1
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
