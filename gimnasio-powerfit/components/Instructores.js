const INSTRUCTORES = [
  {
    nombre: "Marina Sosa",
    especialidad: "Funcional & Musculación",
    iniciales: "MS",
    gradiente: "from-lime-400 to-lime-600",
  },
  {
    nombre: "Tomás Ibáñez",
    especialidad: "Spinning & Cardio",
    iniciales: "TI",
    gradiente: "from-neutral-600 to-neutral-800",
  },
  {
    nombre: "Bruno Aguirre",
    especialidad: "CrossFit & Fuerza",
    iniciales: "BA",
    gradiente: "from-lime-500 to-neutral-900",
  },
  {
    nombre: "Federico Luna",
    especialidad: "Boxeo & Defensa personal",
    iniciales: "FL",
    gradiente: "from-neutral-700 to-neutral-950",
  },
];

export default function Instructores() {
  return (
    <section className="relative bg-neutral-900/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-heading text-sm uppercase tracking-widest text-lime-400">
            Nuestro equipo
          </span>
          <h2 className="mt-3 font-heading text-4xl leading-tight text-white sm:text-5xl">
            INSTRUCTORES QUE TE LLEVAN AL MÁXIMO
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INSTRUCTORES.map((inst) => (
            <div
              key={inst.nombre}
              className="group flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/60 p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/50"
            >
              <div
                className={`flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${inst.gradiente} font-heading text-3xl text-neutral-950 shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3`}
              >
                {inst.iniciales}
              </div>
              <h3 className="mt-5 font-heading text-xl text-white">
                {inst.nombre}
              </h3>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-lime-400">
                {inst.especialidad}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
