"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";

const SERVICES = [
  {
    n: "01",
    title: "Sitios institucionales",
    desc: "La carta de presentación online de tu negocio: rápida, clara y pensada para generar confianza.",
  },
  {
    n: "02",
    title: "E-commerce",
    desc: "Catálogos y tiendas con filtros, carrito y cotizador — vender online sin fricción.",
  },
  {
    n: "03",
    title: "Sistemas de reservas y turnos",
    desc: "Calendarios con disponibilidad real, confirmación instantánea y gestión simple para vos.",
  },
  {
    n: "04",
    title: "Landing pages de alto impacto",
    desc: "Una sola página, un solo objetivo: convertir tráfico de campañas en clientes.",
  },
  {
    n: "05",
    title: "Rediseños y migraciones",
    desc: "Tu sitio actual, pero más rápido, mejor estructurado y sin deuda técnica.",
  },
];

function ServiceRow({ service }) {
  return (
    <motion.div
      className="group relative grid grid-cols-[3rem_1fr] items-baseline gap-6 border-b border-white/[0.08] py-8 md:grid-cols-[5rem_1fr_2fr] md:py-10"
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      <span className="font-mono text-sm text-muted">{service.n}</span>
      <h3 className="font-display text-2xl font-medium text-ink md:text-3xl">
        {service.title}
      </h3>
      <p className="col-span-2 mt-3 max-w-md font-body text-sm leading-relaxed text-muted md:col-span-1 md:mt-0 md:text-base">
        {service.desc}
      </p>
      <motion.span
        variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: 0 }}
        className="absolute bottom-0 left-0 h-[1.5px] w-full bg-accent"
      />
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest2 text-muted">
          02 — Servicios
        </p>
        <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-tight text-ink md:text-5xl">
          Lo que puedo construir para tu negocio
        </h2>
      </Reveal>

      <div className="mt-16 border-t border-white/[0.08]">
        {SERVICES.map((service, i) => (
          <Reveal key={service.n} delay={i * 0.05}>
            <ServiceRow service={service} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
