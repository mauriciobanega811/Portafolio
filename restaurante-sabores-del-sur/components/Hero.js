import { Flame, UtensilsCrossed, Star } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden bg-neutral-950 pt-16"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-red-950 to-amber-950" />
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-amber-700/20 blur-3xl animate-flicker" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-red-800/30 blur-3xl animate-flicker" />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fadeUp">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-700/40 bg-amber-900/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <Flame className="h-3.5 w-3.5" />
              Cocina de autor a fuego vivo
            </div>

            <h1 className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] text-amber-50 text-balance">
              Sabores auténticos,{" "}
              <span className="text-amber-500">momentos inolvidables</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-amber-100/70 leading-relaxed">
              En el corazón de Mendoza, fusionamos las raíces de la cocina
              regional argentina con técnicas de autor: parrilla criolla,
              productos de estación y los mejores vinos de la casa, en un
              ambiente cálido pensado para compartir.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#reservas"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-red-800 hover:bg-red-700 px-8 py-4 text-base font-semibold text-amber-50 shadow-lg shadow-red-950/50 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
              >
                Reservar mesa
              </a>
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-500/40 bg-white/5 hover:bg-white/10 px-8 py-4 text-base font-semibold text-amber-50 backdrop-blur transition-all duration-200 hover:-translate-y-0.5"
              >
                <UtensilsCrossed className="h-5 w-5" />
                Ver menú
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-amber-100/60">
                +12 años ofreciendo cocina regional en Mendoza
              </p>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2.5rem] border border-amber-700/30 bg-gradient-to-br from-red-800 via-amber-900 to-neutral-950 shadow-2xl shadow-black/60">
              <div className="absolute inset-0 bg-noise opacity-30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-10 text-center">
                <Flame className="h-16 w-16 text-amber-400" strokeWidth={1.2} />
                <p className="font-serif text-3xl font-semibold text-amber-50">
                  Fuego, tiempo
                  <br />y tradición
                </p>
                <p className="text-sm text-amber-100/70">
                  Cada plato cocinado con el ritmo de la parrilla criolla
                </p>
              </div>
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/30 backdrop-blur px-5 py-4">
                <p className="font-serif text-lg text-amber-50">Cordero patagónico al asador</p>
                <p className="text-xs text-amber-200/70 mt-1">Especialidad de la casa</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
