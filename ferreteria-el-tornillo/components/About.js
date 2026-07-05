import { HeartHandshake, ShieldCheck, Users, Clock } from "lucide-react";

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Atención cercana",
    text: "Asesoramos a cada cliente como si fuera de la familia, con honestidad y paciencia.",
  },
  {
    icon: ShieldCheck,
    title: "Calidad garantizada",
    text: "Trabajamos solo con marcas reconocidas y probadas por profesionales.",
  },
  {
    icon: Users,
    title: "Compromiso local",
    text: "Somos parte del barrio desde hace tres décadas, generando trabajo genuino.",
  },
];

const HORARIOS = [
  { dia: "Lunes a Viernes", horario: "8:00 a 19:00 hs" },
  { dia: "Sábados", horario: "8:00 a 13:00 hs" },
  { dia: "Domingos", horario: "Cerrado" },
];

export default function About() {
  return (
    <section id="nosotros" className="bg-slate-100 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-block rounded-full bg-amber-600/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-700 ring-1 ring-amber-600/30">
              Nuestra historia
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold uppercase tracking-tight text-slate-900 sm:text-4xl">
              Una ferretería de familia, desde 1990
            </h2>
            <p className="mt-5 text-slate-600">
              Ferretería El Tornillo nació como un pequeño local de barrio a
              comienzos de los años 90, cuando Don Alberto decidió abrir sus
              puertas para ofrecer herramientas y materiales de calidad a los
              vecinos de Mendoza. Con el paso de los años, sus hijos se
              sumaron al negocio y lo convirtieron en un referente para
              maestros mayores de obra, electricistas, plomeros y familias
              que encaran proyectos en su hogar.
            </p>
            <p className="mt-4 text-slate-600">
              Hoy seguimos con la misma filosofía del primer día: asesorar
              con honestidad, mantener stock permanente y ofrecer precios
              justos. Porque para nosotros cada obra, por pequeña que sea, es
              importante.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {VALUES.map((value) => (
                <div key={value.title} className="flex flex-col items-start">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-amber-600 text-white shadow-md">
                    <value.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-slate-900">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{value.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 p-8 text-white shadow-xl">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-600">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase tracking-wide">
                Horarios de atención
              </h3>
            </div>
            <ul className="space-y-4">
              {HORARIOS.map((item) => (
                <li
                  key={item.dia}
                  className="flex items-center justify-between border-b border-slate-700 pb-3 last:border-b-0"
                >
                  <span className="text-slate-300">{item.dia}</span>
                  <span className="font-semibold text-amber-500">
                    {item.horario}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl bg-slate-800 p-5">
              <p className="text-sm text-slate-300">
                <span className="font-bold text-white">
                  +30 años de trayectoria
                </span>{" "}
                acompañando obras y hogares en toda la provincia de Mendoza.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
