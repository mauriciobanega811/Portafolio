import { Flame, Wine, Beef, Users, UtensilsCrossed, Sunset } from "lucide-react";

const items = [
  {
    label: "La parrilla criolla",
    icon: Flame,
    gradient: "from-red-800 via-orange-800 to-amber-900",
  },
  {
    label: "Vinos de la casa",
    icon: Wine,
    gradient: "from-red-950 via-red-800 to-amber-900",
  },
  {
    label: "Cordero al asador",
    icon: Beef,
    gradient: "from-amber-900 via-red-900 to-neutral-950",
  },
  {
    label: "Sobremesas compartidas",
    icon: Users,
    gradient: "from-amber-800 via-amber-950 to-neutral-950",
  },
  {
    label: "Mesa de autor",
    icon: UtensilsCrossed,
    gradient: "from-neutral-900 via-red-950 to-amber-950",
  },
  {
    label: "Atardecer en el patio",
    icon: Sunset,
    gradient: "from-amber-700 via-red-800 to-neutral-950",
  },
];

export default function Galeria() {
  return (
    <section id="galeria" className="relative bg-amber-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-800/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-red-800">
            Galería
          </span>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold text-neutral-900">
            Un vistazo a la experiencia
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-neutral-600">
            Momentos, sabores y el ambiente que nos representan.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${item.gradient} p-6 shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              >
                <div className="absolute inset-0 bg-noise opacity-25" />
                <Icon
                  className="h-12 w-12 text-amber-100/90 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.3}
                />
                <p className="relative mt-4 text-center font-serif text-lg font-semibold text-amber-50">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
