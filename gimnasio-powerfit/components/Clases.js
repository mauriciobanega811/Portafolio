import {
  Activity,
  Bike,
  Flame,
  Sparkles,
  Swords,
  Dumbbell,
} from "lucide-react";

const CLASES = [
  {
    icon: Activity,
    nombre: "Funcional",
    descripcion:
      "Entrenamiento de alta intensidad con movimientos naturales para ganar fuerza, resistencia y agilidad.",
  },
  {
    icon: Bike,
    nombre: "Spinning",
    descripcion:
      "Clases grupales de ciclismo indoor al ritmo de la música. Quemá calorías y liberá el estrés.",
  },
  {
    icon: Flame,
    nombre: "CrossFit",
    descripcion:
      "WODs variados combinando levantamiento olímpico, gimnasia y acondicionamiento metabólico.",
  },
  {
    icon: Sparkles,
    nombre: "Yoga",
    descripcion:
      "Trabajo de flexibilidad, respiración y equilibrio mental para complementar tu entrenamiento.",
  },
  {
    icon: Swords,
    nombre: "Boxeo",
    descripcion:
      "Técnica de boxeo, sacos y trabajo en pareja para mejorar reflejos, potencia y coordinación.",
  },
  {
    icon: Dumbbell,
    nombre: "Musculación libre",
    descripcion:
      "Acceso completo a la sala de pesas con equipamiento de primera línea y asesoramiento personalizado.",
  },
];

export default function Clases() {
  return (
    <section id="clases" className="relative bg-neutral-950 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-heading text-sm uppercase tracking-widest text-lime-400">
            Nuestras disciplinas
          </span>
          <h2 className="mt-3 font-heading text-4xl leading-tight text-white sm:text-5xl">
            ENCONTRÁ TU CLASE IDEAL
          </h2>
          <p className="mt-4 text-lg text-neutral-400">
            Seis disciplinas pensadas para todos los objetivos: bajar de peso,
            ganar músculo, mejorar el rendimiento o simplemente despejar la
            cabeza.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CLASES.map(({ icon: Icon, nombre, descripcion }, i) => (
            <div
              key={nombre}
              className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/50 hover:shadow-xl hover:shadow-lime-400/5"
            >
              <div
                aria-hidden="true"
                className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-lime-400/5 transition-all duration-300 group-hover:bg-lime-400/10"
              />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-lime-400 text-neutral-950 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Icon size={28} strokeWidth={2.5} />
              </div>
              <h3 className="relative mt-6 font-heading text-2xl text-white">
                {nombre}
              </h3>
              <p className="relative mt-3 text-neutral-400">{descripcion}</p>
              <span className="relative mt-5 block text-xs font-bold uppercase tracking-widest text-neutral-600">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
