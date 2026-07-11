import Reveal from "@/components/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Brief y objetivos",
    desc: "Entendemos tu negocio, tu público y qué necesita lograr el sitio.",
  },
  {
    n: "02",
    title: "Diseño",
    desc: "Estructura y estilo visual a medida — nada de plantillas genéricas.",
  },
  {
    n: "03",
    title: "Desarrollo",
    desc: "Next.js + Vercel: código prolijo, rápido y fácil de mantener.",
  },
  {
    n: "04",
    title: "Lanzamiento y soporte",
    desc: "Publicamos, medimos resultados y ajustamos lo que haga falta.",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest2 text-muted">
          03 — Proceso
        </p>
        <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-tight text-ink md:text-5xl">
          Cómo trabajamos, paso a paso
        </h2>
      </Reveal>

      <div className="relative mt-20 grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-6">
        <div className="absolute left-0 right-0 top-[10px] hidden h-px bg-white/[0.08] md:block" />
        {STEPS.map((step, i) => (
          <Reveal key={step.n} delay={i * 0.08} className="relative">
            <div className="flex items-center gap-4 md:block">
              <span className="relative z-10 inline-block h-[6px] w-[6px] shrink-0 rounded-full bg-accent md:mb-6" />
              <span className="font-mono text-sm text-muted md:hidden">
                {step.n}
              </span>
            </div>
            <span className="hidden font-mono text-sm text-muted md:block">
              {step.n}
            </span>
            <h3 className="mt-3 font-display text-xl font-medium text-ink md:text-2xl">
              {step.title}
            </h3>
            <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-muted">
              {step.desc}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
