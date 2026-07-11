import Reveal from "@/components/Reveal";
import MagneticLink from "@/components/MagneticLink";

const FACTS = [
  { n: "05", label: "proyectos recientes" },
  { n: "100%", label: "a medida" },
  { n: "Next.js + Vercel", label: "stack moderno" },
];

export default function Intro() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
      <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-2">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest2 text-muted">
              00 — Sobre mí
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <Reveal>
            <p className="font-body text-2xl leading-relaxed text-ink md:text-[2rem] md:leading-[1.4]">
              Soy Mauricio Banega, desarrollador web freelance. Construyo
              sitios a medida para negocios reales — no plantillas
              genéricas — enfocados en velocidad, claridad y conversión.
              También dirijo{" "}
              <MagneticLink
                href="https://www.mavestech.com.ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-accent/50 text-accent transition-colors duration-300 hover:border-accent"
              >
                Mavestech
              </MagneticLink>
              , donde llevamos estos mismos estándares a proyectos más
              grandes de consultoría IT.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-3">
          <Reveal delay={0.1}>
            <ul className="flex flex-col gap-6 border-t border-white/[0.08] pt-6">
              {FACTS.map((fact) => (
                <li
                  key={fact.label}
                  className="flex flex-col gap-1 font-mono text-sm uppercase tracking-widest2"
                >
                  <span className="text-xl text-ink">{fact.n}</span>
                  <span className="text-muted">{fact.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
