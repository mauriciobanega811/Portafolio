import HeroScene from "@/components/three/HeroScene";
import MagneticLink from "@/components/MagneticLink";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-6 pb-16 pt-36 md:grid-cols-12 md:gap-6 md:px-10 md:pb-24 md:pt-44"
    >
      <div className="relative z-10 md:col-span-7">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest2 text-accent">
            Desarrollo web a medida
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-6 font-display text-[clamp(2.6rem,7vw,6.2rem)] font-medium leading-[0.98] tracking-tight text-ink">
            Sitios web que tu negocio
            <br className="hidden sm:block" /> necesita para vender{" "}
            <span className="text-accent">más</span>.
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-8 max-w-md font-body text-base leading-relaxed text-muted md:text-lg">
            Diseño y desarrollo sitios a medida para pymes y negocios
            locales — catálogos, turneros, reservas y landings que cargan
            rápido, se ven profesionales y convierten visitas en clientes.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4">
            <MagneticLink
              href="#trabajo"
              className="group inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest2 text-ink"
            >
              Ver proyectos
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </MagneticLink>
            <MagneticLink
              href="https://wa.me/5491134401599"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest2 text-accent"
            >
              Hablemos
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </MagneticLink>
          </div>
        </Reveal>
      </div>

      <div className="relative h-[340px] md:col-span-5 md:h-[560px]">
        <HeroScene />
      </div>
    </section>
  );
}
