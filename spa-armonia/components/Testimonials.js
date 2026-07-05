import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Marcela Fernández",
    text: "Desde que empecé a venir a Spa Armonía cambió mi forma de manejar el estrés. El masaje descontracturante es exactamente lo que necesitaba después de semanas largas de trabajo.",
  },
  {
    name: "Luciano Pereyra",
    text: "El circuito spa es una experiencia completa. El ambiente es tan cuidado que apenas entrás ya sentís cómo baja la ansiedad. Reservar el turno online fue súper fácil.",
  },
  {
    name: "Antonella Giménez",
    text: "Hice la sesión de reiki sin saber muy bien qué esperar y salí completamente renovada. El equipo es cálido, profesional y te hacen sentir en casa.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32 bg-stone-50 overflow-hidden">
      <div className="container-spa">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-eyebrow">Lo que dicen de nosotros</span>
          <h2 className="section-title">Testimonios</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="card-soft relative flex flex-col p-8"
            >
              <Quote
                className="text-gold-400/50 mb-4"
                size={32}
                fill="currentColor"
                strokeWidth={0}
              />
              <p className="text-emerald-900/75 leading-relaxed flex-1 italic">
                "{t.text}"
              </p>
              <div className="mt-6 pt-5 border-t border-emerald-900/10">
                <div className="flex gap-1 mb-2 text-gold-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="font-serif text-emerald-900">{t.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
