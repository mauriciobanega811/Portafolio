import { Dumbbell } from "lucide-react";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#clases", label: "Clases" },
  { href: "#horarios", label: "Horarios" },
  { href: "#planes", label: "Planes" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-neutral-800 bg-neutral-950 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
        <a
          href="#inicio"
          className="flex items-center gap-2 font-heading text-xl tracking-wide text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-lime-400 text-neutral-950">
            <Dumbbell size={20} strokeWidth={2.5} />
          </span>
          POWER<span className="text-lime-400">FIT</span>
        </a>

        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-semibold uppercase tracking-wide text-neutral-400">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-lime-400">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-sm text-neutral-600">
          © {year} PowerFit. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
