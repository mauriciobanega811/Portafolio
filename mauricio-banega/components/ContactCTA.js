import Reveal from "@/components/Reveal";
import MagneticLink from "@/components/MagneticLink";

export default function ContactCTA() {
  return (
    <section
      id="contacto"
      className="mx-auto max-w-[1440px] border-t border-white/[0.08] px-6 py-24 md:px-10 md:py-40"
    >
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest2 text-muted">
          05 — Contacto
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,5.5rem)] font-medium leading-[1.02] text-ink">
          ¿Tenés un proyecto en mente?
        </h2>
      </Reveal>

      <Reveal delay={0.16}>
        <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-14">
          <MagneticLink
            href="mailto:hola@mavestech.com.ar"
            className="group inline-flex items-center gap-3 font-display text-2xl text-ink transition-colors duration-300 hover:text-accent md:text-3xl"
          >
            hola@mavestech.com.ar
            <span className="inline-block font-mono text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </MagneticLink>
          <MagneticLink
            href="https://wa.me/5492610000000"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 font-display text-2xl text-ink transition-colors duration-300 hover:text-accent md:text-3xl"
          >
            WhatsApp
            <span className="inline-block font-mono text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </MagneticLink>
        </div>
      </Reveal>

      <Reveal delay={0.24}>
        <p className="mt-16 max-w-md font-body text-sm leading-relaxed text-muted">
          ¿Buscás un proyecto de consultoría IT más grande? Conocé{" "}
          <MagneticLink
            href="https://www.mavestech.com.ar/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-accent/50 text-accent transition-colors duration-300 hover:border-accent"
          >
            Mavestech
          </MagneticLink>
          .
        </p>
      </Reveal>
    </section>
  );
}
