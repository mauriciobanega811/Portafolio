"use client";

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, Wine } from "lucide-react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#menu", label: "Menú" },
  { href: "#reservas", label: "Reservas" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

const WHATSAPP_URL =
  "https://wa.me/5491134401599?text=" +
  encodeURIComponent("Hola! Quisiera hacer una consulta sobre Sabores del Sur.");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-neutral-950/95 backdrop-blur shadow-lg shadow-black/30"
          : "bg-neutral-950/70 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <a
            href="#inicio"
            className="flex items-center gap-2 font-serif text-xl md:text-2xl font-semibold text-amber-50 tracking-wide"
          >
            <Wine className="h-6 w-6 text-amber-500" strokeWidth={1.5} />
            Sabores del Sur
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-amber-100/80 hover:text-amber-400 transition-colors duration-200 tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-red-800 hover:bg-red-700 px-5 py-2.5 text-sm font-semibold text-amber-50 transition-colors duration-200 shadow-md shadow-red-950/40"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-amber-100 hover:bg-white/10 transition-colors"
            aria-label="Abrir menú"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-amber-900/40 bg-neutral-950/98 backdrop-blur">
          <div className="flex flex-col gap-1 px-4 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-md px-3 py-3 text-base font-medium text-amber-100/90 hover:bg-white/5 hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-red-800 hover:bg-red-700 px-5 py-3 text-sm font-semibold text-amber-50 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Escribinos por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
