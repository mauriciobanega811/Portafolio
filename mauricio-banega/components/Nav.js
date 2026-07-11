"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { href: "#trabajo", label: "Trabajo" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[9000] transition-colors duration-500 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-sm border-b border-white/[0.08]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#top"
          data-cursor-hover
          className="font-mono text-xs uppercase tracking-widest2 text-ink"
        >
          MB <span className="hidden text-muted sm:inline">/ Mauricio Banega</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-widest2 text-muted">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-cursor-hover
                  className="relative inline-block py-1 transition-colors duration-300 hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-muted">
            <span className="inline-block h-[6px] w-[6px] rounded-full bg-accent animate-blink" />
            ( Disponible para proyectos )
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          data-cursor-hover
          className="flex flex-col gap-[5px] md:hidden"
          aria-label="Abrir menú"
        >
          <span
            className={`h-[1px] w-6 bg-ink transition-transform duration-300 ${
              open ? "translate-y-[3px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[1px] w-6 bg-ink transition-opacity duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-[1px] w-6 bg-ink transition-transform duration-300 ${
              open ? "-translate-y-[3px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-bg md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-6">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-mono text-sm uppercase tracking-widest2 text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 border-t border-white/[0.08] px-6 py-4 font-mono text-[11px] uppercase tracking-widest2 text-muted">
              <span className="inline-block h-[6px] w-[6px] rounded-full bg-accent animate-blink" />
              ( Disponible para proyectos )
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
