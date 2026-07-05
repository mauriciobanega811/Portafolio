import { Clock } from "lucide-react";
import { services, formatARS } from "./servicesData";

export default function Services() {
  return (
    <section id="servicios" className="relative py-24 sm:py-32 bg-stone-50">
      <div className="container-spa">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-eyebrow">Nuestros rituales</span>
          <h2 className="section-title">Servicios pensados para vos</h2>
          <p className="mt-5 text-emerald-900/65 leading-relaxed">
            Cada tratamiento está diseñado para devolverte la calma, aliviar
            tensiones y reconectar con tu bienestar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="card-soft group relative flex flex-col p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-15px_rgba(15,81,50,0.25)]"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-emerald-700/10 text-emerald-700 mb-6 transition-colors duration-300 group-hover:bg-emerald-700 group-hover:text-white">
                  <Icon size={26} strokeWidth={1.75} />
                </div>

                <h3 className="font-serif text-xl text-emerald-900 mb-2">
                  {service.name}
                </h3>

                <p className="text-sm text-emerald-900/60 leading-relaxed flex-1">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center justify-between pt-5 border-t border-emerald-900/10">
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-900/55">
                    <Clock size={14} />
                    {service.duration}
                  </span>
                  <span className="font-serif text-lg text-gold-500">
                    {formatARS(service.price)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <a href="#reservar" className="btn-primary">
            Reservar mi turno
          </a>
        </div>
      </div>
    </section>
  );
}
