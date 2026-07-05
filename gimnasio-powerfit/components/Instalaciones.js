import {
  Dumbbell,
  Boxes,
  Bike,
  DoorOpen,
  Trees,
  Flower2,
} from "lucide-react";

const INSTALACIONES = [
  {
    nombre: "Sala de musculación",
    icon: Dumbbell,
    gradiente: "from-neutral-800 to-neutral-950",
  },
  {
    nombre: "Box de CrossFit",
    icon: Boxes,
    gradiente: "from-lime-500/30 to-neutral-950",
  },
  {
    nombre: "Sala de spinning",
    icon: Bike,
    gradiente: "from-neutral-800 to-neutral-950",
  },
  {
    nombre: "Vestuarios",
    icon: DoorOpen,
    gradiente: "from-lime-500/20 to-neutral-950",
  },
  {
    nombre: "Zona funcional outdoor",
    icon: Trees,
    gradiente: "from-neutral-800 to-neutral-950",
  },
  {
    nombre: "Sala de yoga",
    icon: Flower2,
    gradiente: "from-lime-500/20 to-neutral-950",
  },
];

export default function Instalaciones() {
  return (
    <section id="instalaciones" className="relative bg-neutral-950 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-heading text-sm uppercase tracking-widest text-lime-400">
            Nuestro espacio
          </span>
          <h2 className="mt-3 font-heading text-4xl leading-tight text-white sm:text-5xl">
            INSTALACIONES DE PRIMER NIVEL
          </h2>
          <p className="mt-4 text-lg text-neutral-400">
            Más de 1500 m² pensados para que entrenes cómodo, seguro y sin
            esperas.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INSTALACIONES.map(({ nombre, icon: Icon, gradiente }) => (
            <div
              key={nombre}
              className={`group relative flex h-52 flex-col justify-end overflow-hidden rounded-2xl border border-neutral-800 bg-gradient-to-br ${gradiente} p-6 transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/50`}
            >
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-24 w-24 rotate-12 rounded-xl border-4 border-white/5 transition-transform duration-500 group-hover:rotate-45"
              />
              <Icon
                size={40}
                strokeWidth={1.5}
                className="mb-4 text-lime-400 transition-transform duration-300 group-hover:scale-110"
              />
              <h3 className="font-heading text-xl text-white">{nombre}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
