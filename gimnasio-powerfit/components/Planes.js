import { Check, Star } from "lucide-react";
import { buildWhatsappLink } from "@/lib/whatsapp";

const PLANES = [
  {
    nombre: "Mensual",
    precio: "$18.000",
    periodo: "/mes",
    destacado: false,
    features: [
      "Acceso ilimitado al gimnasio",
      "Todas las clases grupales",
      "Casillero personal",
    ],
  },
  {
    nombre: "Trimestral",
    precio: "$48.000",
    periodo: "/trimestre",
    destacado: true,
    badge: "Más elegido",
    features: [
      "Todo lo del plan Mensual",
      "1 sesión con entrenador personal/mes",
      "Descuento en suplementos",
    ],
  },
  {
    nombre: "Anual",
    precio: "$170.000",
    periodo: "/año",
    destacado: false,
    features: [
      "Todo lo del plan Trimestral",
      "Evaluación física trimestral",
      "Invitados gratis x2 al mes",
    ],
  },
];

export default function Planes() {
  return (
    <section id="planes" className="relative bg-neutral-950 py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-lime-400/5 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-heading text-sm uppercase tracking-widest text-lime-400">
            Planes de membresía
          </span>
          <h2 className="mt-3 font-heading text-4xl leading-tight text-white sm:text-5xl">
            ELEGÍ TU PLAN Y SUMATE
          </h2>
          <p className="mt-4 text-lg text-neutral-400">
            Sin letra chica, sin ataduras. Cancelás cuando quieras.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PLANES.map((plan) => (
            <div
              key={plan.nombre}
              className={`relative flex flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 ${
                plan.destacado
                  ? "border-lime-400 bg-gradient-to-b from-lime-400/10 to-neutral-900 shadow-xl shadow-lime-400/10 lg:scale-105"
                  : "border-neutral-800 bg-neutral-900/60"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-lime-400 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-neutral-950 shadow-lg">
                  <Star size={14} fill="currentColor" />
                  {plan.badge}
                </span>
              )}

              <h3 className="font-heading text-2xl text-white">
                {plan.nombre}
              </h3>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-heading text-5xl text-lime-400">
                  {plan.precio}
                </span>
                <span className="text-neutral-500">{plan.periodo}</span>
              </div>
              <p className="mt-1 text-xs text-neutral-600">ARS · impuestos incluidos</p>

              <ul className="mt-8 flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-400/15 text-lime-400">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span className="text-neutral-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={buildWhatsappLink(
                  `¡Hola PowerFit! Quiero sumarme con el plan ${plan.nombre} (${plan.precio}${plan.periodo}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex items-center justify-center rounded-full py-3.5 text-sm font-bold uppercase tracking-wide transition-all hover:scale-105 active:scale-95 ${
                  plan.destacado
                    ? "bg-lime-400 text-neutral-950 hover:bg-lime-300"
                    : "border-2 border-neutral-700 text-white hover:border-lime-400 hover:text-lime-400"
                }`}
              >
                Quiero sumarme
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
