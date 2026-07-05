const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#reservar", label: "Reservar Turno" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-emerald-950 bg-emerald-900 border-t border-white/10">
      <div className="container-spa py-14">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="text-center md:text-left">
            <p className="font-serif text-xl text-white">🌿 Spa Armonía</p>
            <p className="text-sm text-emerald-50/55 mt-2 max-w-xs">
              Relajate, reconectá y renacé en un espacio pensado para tu
              bienestar integral.
            </p>
          </div>

          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-emerald-50/70 hover:text-gold-400 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-emerald-50/45">
            © {year} Spa Armonía. Todos los derechos reservados. Calle Las
            Heras 500, Mendoza, Argentina.
          </p>
        </div>
      </div>
    </footer>
  );
}
