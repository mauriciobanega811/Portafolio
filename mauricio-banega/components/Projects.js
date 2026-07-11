import Reveal from "@/components/Reveal";
import MagneticLink from "@/components/MagneticLink";

// NOTE: `demo` hrefs are placeholders ("#") — reemplazar por la URL de
// Vercel de cada sitio una vez desplegado. `code` apunta al subdirectorio
// correspondiente dentro del repo público Portafolio.
const PROJECTS = [
  {
    name: "Ferretería El Tornillo",
    desc: "Catálogo de productos filtrable con cotizador flotante que arma un pedido y lo envía por WhatsApp.",
    tags: ["Next.js", "Cotizador", "WhatsApp"],
    demo: "#",
    code: "https://github.com/mauriciobanega811/Portafolio/tree/main/ferreteria-el-tornillo",
    accent: "#f5a623",
    span: "md:col-span-7",
  },
  {
    name: "Spa Armonía",
    desc: "Turnero de citas con calendario, franjas horarias con disponibilidad simulada y confirmación instantánea.",
    tags: ["Next.js", "Turnero", "Calendario"],
    demo: "#",
    code: "https://github.com/mauriciobanega811/Portafolio/tree/main/spa-armonia",
    accent: "#34d399",
    span: "md:col-span-5",
  },
  {
    name: "Salón Bella Vita",
    desc: "Reserva de turnos con selección de estilista, cada una con su propia disponibilidad horaria.",
    tags: ["Next.js", "Turnero", "Multi-staff"],
    demo: "#",
    code: "https://github.com/mauriciobanega811/Portafolio/tree/main/salon-bella-vita",
    accent: "#fb7185",
    span: "md:col-span-5",
  },
  {
    name: "Restaurante Sabores del Sur",
    desc: "Reserva de mesas con control de cupo simulado y código de confirmación único por reserva.",
    tags: ["Next.js", "Reservas", "Menú digital"],
    demo: "#",
    code: "https://github.com/mauriciobanega811/Portafolio/tree/main/restaurante-sabores-del-sur",
    accent: "#f43f5e",
    span: "md:col-span-7",
  },
  {
    name: "Gimnasio PowerFit",
    desc: "Agenda semanal de clases filtrable por día y disciplina, con reserva de clase de prueba y cupos en tiempo real.",
    tags: ["Next.js", "Agenda", "Reservas"],
    demo: "#",
    code: "https://github.com/mauriciobanega811/Portafolio/tree/main/gimnasio-powerfit",
    accent: "#a3e635",
    span: "md:col-span-12",
  },
];

function ProjectCard({ project }) {
  return (
    <div
      className="group relative flex h-full flex-col justify-between border border-white/[0.08] p-8 transition-colors duration-300 hover:border-white/20 md:p-10"
      style={{ borderTopColor: project.accent, borderTopWidth: "2px" }}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-medium text-ink md:text-3xl">
            {project.name}
          </h3>
          <span
            aria-hidden="true"
            className="mt-1 h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: project.accent }}
          />
        </div>
        <p className="mt-4 max-w-lg font-body text-sm leading-relaxed text-muted md:text-base">
          {project.desc}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border border-white/[0.12] px-3 py-1 font-mono text-[11px] uppercase tracking-widest2 text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest2">
          {/* demo href is a placeholder until each site has a live Vercel URL */}
          <MagneticLink
            href={project.demo}
            target={project.demo !== "#" ? "_blank" : undefined}
            rel={project.demo !== "#" ? "noopener noreferrer" : undefined}
            className="text-ink transition-colors duration-300 hover:text-accent"
          >
            Ver demo →
          </MagneticLink>
          <MagneticLink
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors duration-300 hover:text-ink"
          >
            Ver código →
          </MagneticLink>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="trabajo" className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest2 text-muted">
          01 — Trabajo
        </p>
        <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-tight text-ink md:text-5xl">
          Cinco sitios, cinco negocios distintos
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-12">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.05} className={project.span}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
