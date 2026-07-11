"use client";

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#reservar", label: "Reservar Turno" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

const WHATSAPP_URL =
  "https://wa.me/5491134401599?text=" +
  encodeURIComponent("Hola! Quisiera consultar por un turno en Spa Armonía.");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-stone-50/90 backdrop-blur-md shadow-[0_4px_20px_-10px_rgba(15,81,50,0.25)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container-spa flex items-center justify-between py-4">
        <a
          href="#inicio"
          className="font-serif text-xl sm:text-2xl text-emerald-900 tracking-tight"
        >
          🌿 Spa Armonía
        </a>

        <ul className="hidden lg:flex items-center gap-9">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm tracking-wide text-emerald-900/80 hover:text-emerald-700 transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-sm py-2.5 px-5"
          >
            <MessageCircle size={17} />
            WhatsApp
          </a>
        </div>

        <button
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-emerald-900 p-2 -mr-2"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="bg-stone-50/95 backdrop-blur-md border-t border-emerald-900/10 px-6 pb-6 pt-2">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-emerald-900/85 hover:text-emerald-700 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-sm py-2.5 px-5 mt-3 w-full"
          >
            <MessageCircle size={17} />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
