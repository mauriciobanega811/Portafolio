const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#estilistas", label: "Estilistas" },
  { href: "#reservar", label: "Reservar" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <a
          href="#inicio"
          className="font-display text-2xl text-white tracking-wide flex items-center gap-2"
        >
          <span>💇‍♀️</span>
          <span>
            Bella <span className="text-rose-500">Vita</span>
          </span>
        </a>

        <nav className="flex flex-wrap justify-center gap-6">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-neutral-400 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-neutral-500 text-center md:text-right">
          © {year} Salón Bella Vita.
          <br className="md:hidden" /> Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
