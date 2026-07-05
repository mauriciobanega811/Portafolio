const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#productos", label: "Productos" },
  { href: "#cotizador", label: "Cotizador" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 bg-slate-900 py-10 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-slate-800 pb-8 md:flex-row">
          <a
            href="#inicio"
            className="flex items-center gap-2 font-heading text-lg font-bold uppercase tracking-wide text-white"
          >
            <span className="text-2xl">🔧</span>
            <span>
              Ferretería <span className="text-amber-500">El Tornillo</span>
            </span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold uppercase tracking-wide text-slate-400 transition-colors hover:text-amber-500"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 pt-6 text-xs sm:flex-row">
          <p>
            © {year} Ferretería El Tornillo. Todos los derechos reservados.
          </p>
          <p>Av. San Martín 1234, Mendoza, Argentina</p>
        </div>
      </div>
    </footer>
  );
}
