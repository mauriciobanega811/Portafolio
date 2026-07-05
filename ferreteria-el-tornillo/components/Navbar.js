"use client";

import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "../lib/constants";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#productos", label: "Productos" },
  { href: "#cotizador", label: "Cotizador" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppLink(
    "Hola! Quiero hacer una consulta sobre productos de Ferretería El Tornillo."
  );

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/90 border-b border-slate-800 shadow-lg">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#inicio"
            className="flex items-center gap-2 font-heading text-lg sm:text-xl font-bold uppercase tracking-wide text-white"
          >
            <span className="text-2xl">🔧</span>
            <span>
              Ferretería <span className="text-amber-500">El Tornillo</span>
            </span>
          </a>

          <div className="hidden md:flex md:items-center md:gap-8">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-wide text-slate-200 transition-colors hover:text-amber-500"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-amber-600 px-4 py-2 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-amber-500"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-200 hover:bg-slate-800 md:hidden"
            aria-label="Abrir menú"
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-800 bg-slate-900 md:hidden">
          <div className="space-y-1 px-4 py-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-base font-semibold uppercase tracking-wide text-slate-200 hover:bg-slate-800 hover:text-amber-500"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-md bg-amber-600 px-4 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-amber-500"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
