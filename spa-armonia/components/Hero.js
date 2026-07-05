import { Leaf, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-stone-50 to-stone-50"
    >
      {/* Soft blurred decorative shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl animate-blob" />
        <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-gold-400/20 blur-3xl animate-blob [animation-delay:3s]" />
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl animate-blob [animation-delay:6s]" />
      </div>

      <div className="container-spa relative py-28 sm:py-36 lg:py-44">
        <div className="mx-auto max-w-3xl text-center fade-in-up">
          <span className="section-eyebrow">
            <Leaf className="inline-block mb-1 mr-1.5" size={14} />
            Bienestar &amp; equilibrio en Mendoza
          </span>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.1] text-emerald-900">
            Relajate. Reconectá.
            <br />
            <span className="text-gold-500">Renacé.</span>
          </h1>

          <p className="mt-7 text-base sm:text-lg text-emerald-900/70 max-w-xl mx-auto leading-relaxed">
            Un refugio de calma pensado para vos. Dejá atrás el ritmo del día
            a día y regalate una experiencia de relajación profunda, cuidado
            genuino y bienestar integral.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#reservar" className="btn-primary">
              <Sparkles size={18} />
              Reservar mi turno
            </a>
            <a href="#servicios" className="btn-secondary">
              Ver servicios
            </a>
          </div>

          <div className="mt-16 flex items-center justify-center gap-8 sm:gap-14 text-emerald-900/60">
            <div className="text-center">
              <p className="font-serif text-2xl sm:text-3xl text-emerald-800">+10</p>
              <p className="text-xs sm:text-sm tracking-wide">años de experiencia</p>
            </div>
            <div className="h-10 w-px bg-emerald-900/15" />
            <div className="text-center">
              <p className="font-serif text-2xl sm:text-3xl text-emerald-800">6</p>
              <p className="text-xs sm:text-sm tracking-wide">rituales de bienestar</p>
            </div>
            <div className="h-10 w-px bg-emerald-900/15" />
            <div className="text-center">
              <p className="font-serif text-2xl sm:text-3xl text-emerald-800">+2000</p>
              <p className="text-xs sm:text-sm tracking-wide">clientes felices</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
