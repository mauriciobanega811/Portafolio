export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-[1440px] px-6 py-10 md:px-10">
      <div className="flex flex-col gap-6 border-t border-white/[0.08] pt-8 font-mono text-xs uppercase tracking-widest2 text-muted md:flex-row md:items-center md:justify-between">
        <span className="text-ink">Mauricio Banega</span>

        <div className="flex flex-wrap gap-6">
          <a
            href="mailto:hola@mavestech.com.ar"
            data-cursor-hover
            className="transition-colors duration-300 hover:text-ink"
          >
            hola@mavestech.com.ar
          </a>
          <a
            href="https://wa.me/5492610000000"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="transition-colors duration-300 hover:text-ink"
          >
            WhatsApp
          </a>
          <a
            href="https://www.mavestech.com.ar/"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="transition-colors duration-300 hover:text-ink"
          >
            Mavestech
          </a>
        </div>

        <span>© {year} — Todos los derechos reservados</span>
      </div>

      <p className="mt-6 font-mono text-[11px] uppercase tracking-widest2 text-muted/70">
        Diseñado y desarrollado por Mauricio Banega — Next.js · Three.js · Vercel
      </p>
    </footer>
  );
}
