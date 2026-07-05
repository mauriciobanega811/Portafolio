import { Scissors, Palette, Gem, Sparkles, Wand2, Heart } from "lucide-react";

const ITEMS = [
  {
    label: "Balayage rubio miel",
    icon: Palette,
    gradient: "from-amber-200 via-rose-200 to-rose-400",
  },
  {
    label: "Corte bob moderno",
    icon: Scissors,
    gradient: "from-neutral-800 via-neutral-700 to-rose-800",
  },
  {
    label: "Uñas esculpidas nude",
    icon: Gem,
    gradient: "from-rose-100 via-rose-300 to-amber-200",
  },
  {
    label: "Piel luminosa post-facial",
    icon: Sparkles,
    gradient: "from-rose-300 via-amber-100 to-white",
  },
  {
    label: "Alisado keratina",
    icon: Wand2,
    gradient: "from-neutral-900 via-rose-900 to-rose-600",
  },
  {
    label: "Maquillaje social",
    icon: Heart,
    gradient: "from-rose-400 via-rose-600 to-neutral-900",
  },
];

export default function Galeria() {
  return (
    <section id="galeria" className="py-24 md:py-32 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-rose-600 uppercase tracking-widest text-xs font-semibold mb-3">
            Resultados reales
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-neutral-900 mb-4">
            Antes y después
          </h2>
          <div className="gold-divider w-24 mx-auto mb-4" />
          <p className="text-neutral-500">
            Una muestra de las transformaciones que hacemos todos los días.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-90 group-hover:opacity-100 transition-opacity`}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.3),transparent_60%)]" />
                <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
                  <Icon
                    size={40}
                    className="text-white/90 mb-4 drop-shadow group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="inline-block text-white/80 text-[10px] uppercase tracking-widest border border-white/40 rounded-full px-3 py-1 mb-3">
                    Antes / Después
                  </span>
                  <p className="font-display text-2xl text-white drop-shadow-sm leading-tight">
                    {item.label}
                  </p>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
