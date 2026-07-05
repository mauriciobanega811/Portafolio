import { Mountain, Wheat, ChefHat, Heart } from "lucide-react";

const pillars = [
  {
    icon: Mountain,
    title: "Raíces cuyanas",
    desc: "Nacimos al pie de la cordillera y eso se siente en cada plato: producto local, estacionalidad y respeto por la materia prima.",
  },
  {
    icon: Wheat,
    title: "Producto de estación",
    desc: "Trabajamos con productores de la región para llevar a la mesa lo mejor de cada época del año.",
  },
  {
    icon: ChefHat,
    title: "Cocina de autor",
    desc: "Recetas tradicionales reinterpretadas con técnica contemporánea, sin perder su esencia.",
  },
  {
    icon: Heart,
    title: "Hospitalidad genuina",
    desc: "Cada mesa es recibida como en una casa de familia: con calidez, atención y tiempo para disfrutar.",
  },
];

export default function Nosotros() {
  return (
    <section id="nosotros" className="relative bg-neutral-950 py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-amber-950/20 to-neutral-950" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400">
              Nuestra historia
            </span>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold text-amber-50 text-balance">
              Una cocina que cuenta la historia del sur
            </h2>
            <p className="mt-6 text-amber-100/70 leading-relaxed">
              Sabores del Sur nació en 2013 de la mano del chef Martín
              Aguirre, con la idea simple de honrar los sabores con los que
              creció: el asado de los domingos, el locro de las fiestas
              patrias y los vinos de la bodega familiar. Desde entonces,
              construimos un lugar donde la cocina regional argentina se
              encuentra con una mirada contemporánea.
            </p>
            <p className="mt-4 text-amber-100/70 leading-relaxed">
              Hoy, con un equipo apasionado y un salón pensado para
              encuentros largos y sobremesas memorables, seguimos fieles a
              una idea: la mejor gastronomía nace de la identidad de su
              tierra.
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-amber-800/30 bg-white/5 p-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-700 to-red-900">
                <ChefHat className="h-7 w-7 text-amber-50" />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-amber-50">
                  Martín Aguirre
                </p>
                <p className="text-sm text-amber-100/60">
                  Chef ejecutivo y fundador
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-amber-800/30 bg-white/5 p-6 transition-colors duration-200 hover:bg-white/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-500/15">
                    <Icon className="h-5 w-5 text-amber-400" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-amber-50">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-amber-100/60 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
