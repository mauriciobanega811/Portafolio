import MagneticLink from "@/components/MagneticLink";
import { PROJECTS } from "@/lib/projects";

/**
 * Plain-HTML project list — always reachable via keyboard tab order and
 * screen readers, independent of WebGL/canvas hover-and-click. Doubles as:
 *  - the "compact" secondary reference shown under the 3D scene when it's
 *    running (a `<details>` disclosure, fully native and keyboard operable),
 *  - the "primary" sole content shown when WebGL is unavailable or
 *    `prefers-reduced-motion` rules out the animated camera-fly interaction.
 * In both cases every project's demo/code links are reachable directly,
 * with no dependency on the 3D interaction.
 */
function ProjectRow({ project }) {
  return (
    <li className="border-b border-white/[0.08] py-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
            <h3 className="font-display text-lg font-medium text-ink md:text-xl">
              {project.name}
            </h3>
          </div>
          <p className="mt-2 max-w-lg font-body text-sm leading-relaxed text-muted">
            {project.desc}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="border border-white/[0.12] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest2 text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex shrink-0 items-center gap-5 font-mono text-xs uppercase tracking-widest2">
          <MagneticLink
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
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
    </li>
  );
}

export default function CuadraFallbackList({ variant = "compact" }) {
  const items = (
    <ul>
      {PROJECTS.map((project) => (
        <ProjectRow key={project.name} project={project} />
      ))}
    </ul>
  );

  if (variant === "primary") {
    return <div className="mt-16 border-t border-white/[0.08]">{items}</div>;
  }

  return (
    <details className="group mt-10 border-t border-white/[0.08] pt-6">
      <summary
        data-cursor-hover
        className="cursor-pointer list-none font-mono text-xs uppercase tracking-widest2 text-muted transition-colors duration-300 hover:text-ink [&::-webkit-details-marker]:hidden"
      >
        Ver todos los proyectos
        <span className="ml-2 inline-block transition-transform duration-300 group-open:rotate-90">
          →
        </span>
      </summary>
      <div className="mt-2">{items}</div>
    </details>
  );
}
