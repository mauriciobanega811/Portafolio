import { Wine } from "lucide-react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#menu", label: "Menú" },
  { href: "#reservas", label: "Reservas" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-amber-900/30 bg-neutral-950 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <a
            href="#inicio"
            className="flex items-center gap-2 font-serif text-xl font-semibold text-amber-50"
          >
            <Wine className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
            Sabores del Sur
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-amber-100/60 hover:text-amber-400 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-amber-900/20 pt-6 text-center">
          <p className="text-xs text-amber-100/40">
            © {year} Sabores del Sur. Todos los derechos reservados. Av.
            Belgrano 1500, Mendoza, Argentina.
          </p>
        </div>
      </div>
    </footer>
  );
}
