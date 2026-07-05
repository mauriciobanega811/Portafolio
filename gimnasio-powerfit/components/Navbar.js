"use client";

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, Dumbbell } from "lucide-react";
import { buildWhatsappLink } from "@/lib/whatsapp";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#clases", label: "Clases" },
  { href: "#horarios", label: "Horarios" },
  { href: "#planes", label: "Planes" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800 shadow-lg shadow-black/40"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 md:h-20">
        <a
          href="#inicio"
          className="flex items-center gap-2 font-heading text-xl md:text-2xl tracking-wide text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-lime-400 text-neutral-950">
            <Dumbbell size={20} strokeWidth={2.5} />
          </span>
          POWER<span className="text-lime-400">FIT</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-body text-sm font-semibold uppercase tracking-wide text-neutral-200">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative transition-colors hover:text-lime-400 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-lime-400 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href={buildWhatsappLink("¡Hola PowerFit! Quiero más información.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-neutral-950 transition-all hover:bg-lime-300 hover:scale-105 active:scale-95"
          >
            <MessageCircle size={18} strokeWidth={2.5} />
            WhatsApp
          </a>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-neutral-950/98 border-t border-neutral-800 px-4 pb-6 pt-2">
          <ul className="flex flex-col gap-1 font-body text-base font-semibold uppercase tracking-wide text-neutral-200">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 transition-colors hover:bg-neutral-900 hover:text-lime-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={buildWhatsappLink("¡Hola PowerFit! Quiero más información.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-sm font-bold uppercase tracking-wide text-neutral-950 transition-all hover:bg-lime-300"
          >
            <MessageCircle size={18} strokeWidth={2.5} />
            Escribinos por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
