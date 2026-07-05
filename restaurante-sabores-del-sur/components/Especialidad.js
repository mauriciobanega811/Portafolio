import { Flame, Clock, Award, ChefHat } from "lucide-react";

export default function Especialidad() {
  return (
    <section className="relative bg-amber-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[2.5rem] border border-amber-900/10 bg-white shadow-2xl shadow-amber-900/10 lg:grid-cols-2">
          {/* Visual side */}
          <div className="relative flex items-center justify-center bg-gradient-to-br from-red-900 via-amber-900 to-neutral-950 p-12 sm:p-16">
            <div className="absolute inset-0 bg-noise opacity-30" />
            <div className="absolute -top-10 -left-10 h-56 w-56 rounded-full bg-amber-600/20 blur-3xl animate-flicker" />
            <div className="relative flex flex-col items-center text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-amber-400/30 bg-amber-500/10">
                <Flame className="h-12 w-12 text-amber-400" strokeWidth={1.3} />
              </div>
              <p className="mt-6 font-serif text-4xl font-semibold text-amber-50">
                Cordero patagónico
              </p>
              <p className="font-serif text-2xl text-amber-200/80">
                al asador
              </p>
            </div>
          </div>

          {/* Content side */}
          <div className="flex flex-col justify-center p-10 sm:p-16">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-red-800/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-red-800">
              <Award className="h-3.5 w-3.5" />
              Especialidad del chef
            </span>
            <h2 className="mt-5 font-serif text-3xl sm:text-4xl font-semibold text-neutral-900 text-balance">
              Seis horas de cocción, generaciones de tradición
            </h2>
            <p className="mt-5 text-neutral-600 leading-relaxed">
              Nuestro cordero patagónico se cocina lentamente a la cruz,
              sobre brasas de leña de espinillo, siguiendo la técnica que el
              chef aprendió de su abuelo en la Patagonia. El resultado: carne
              tierna, jugosa y con un sabor ahumado inconfundible, acompañada
              de papines andinos y una salsa criolla de la casa.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 rounded-xl bg-amber-900/5 p-4">
                <Clock className="h-5 w-5 shrink-0 text-red-800" />
                <div>
                  <p className="text-sm font-semibold text-neutral-900">
                    6 horas
                  </p>
                  <p className="text-xs text-neutral-500">de cocción lenta</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-amber-900/5 p-4">
                <ChefHat className="h-5 w-5 shrink-0 text-red-800" />
                <div>
                  <p className="text-sm font-semibold text-neutral-900">
                    Receta familiar
                  </p>
                  <p className="text-xs text-neutral-500">de tres generaciones</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50 px-6 py-5">
              <div>
                <p className="text-sm text-neutral-500">Precio</p>
                <p className="font-serif text-2xl font-semibold text-amber-900">
                  $19.000
                </p>
              </div>
              <a
                href="#reservas"
                className="inline-flex items-center justify-center rounded-full bg-red-800 hover:bg-red-700 px-6 py-3 text-sm font-semibold text-amber-50 transition-colors duration-200"
              >
                Reservar mesa
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
