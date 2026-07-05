import { Sparkles, Scissors, Star } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-neutral-900 pt-16 md:pt-20"
    >
      {/* Decorative gradient shapes */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gradient-to-br from-rose-600/40 to-transparent blur-3xl" />
      <div className="absolute -bottom-40 -left-24 w-[28rem] h-[28rem] rounded-full bg-gradient-to-tr from-rose-900/50 via-rose-700/20 to-transparent blur-3xl" />
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-20 grid md:grid-cols-2 gap-14 items-center w-full">
        <div className="animate-slide-up">
          <div className="inline-flex items-center gap-2 text-gold border border-gold/40 rounded-full px-4 py-1.5 text-xs tracking-widest uppercase mb-6">
            <Sparkles size={14} />
            Salón de belleza en Mendoza
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-white mb-6">
            Tu mejor versión
            <br />
            <span className="text-rose-500">empieza acá</span>
          </h1>
          <p className="text-neutral-300 text-lg max-w-md mb-10 leading-relaxed">
            Color, cortes, uñas y estética facial con un equipo de estilistas
            expertas. Vení a vivir una experiencia de belleza pensada para vos.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#reservar"
              className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3.5 rounded-full font-medium transition-all duration-200 hover:shadow-xl hover:shadow-rose-900/40 hover:-translate-y-0.5"
            >
              Reservar turno
            </a>
            <a
              href="#servicios"
              className="border border-white/30 hover:border-gold hover:text-gold text-white px-8 py-3.5 rounded-full font-medium transition-all duration-200"
            >
              Ver servicios
            </a>
          </div>

          <div className="flex items-center gap-6 mt-12 text-neutral-400 text-sm">
            <div className="flex items-center gap-1.5">
              <Star size={16} className="text-gold fill-gold" />
              <Star size={16} className="text-gold fill-gold" />
              <Star size={16} className="text-gold fill-gold" />
              <Star size={16} className="text-gold fill-gold" />
              <Star size={16} className="text-gold fill-gold" />
              <span className="ml-2">+500 clientas felices</span>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="relative w-full aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-rose-600 via-rose-700 to-neutral-900 rotate-6 shadow-2xl" />
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tl from-neutral-900 via-rose-900/60 to-rose-500/40 -rotate-3 border border-gold/30 flex items-center justify-center">
              <div className="text-center px-10">
                <Scissors size={56} className="mx-auto text-gold mb-4" />
                <p className="font-display text-3xl text-white italic">
                  "Belleza que se siente,
                  <br />
                  estilo que se nota"
                </p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl px-6 py-4 text-neutral-900">
              <p className="font-display text-2xl text-rose-600 font-semibold">14</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wide">
                Servicios disponibles
              </p>
            </div>
            <div className="absolute -top-6 -right-4 bg-neutral-900 border border-gold/40 rounded-2xl shadow-xl px-6 py-4">
              <p className="font-display text-2xl text-gold font-semibold">4</p>
              <p className="text-xs text-neutral-400 uppercase tracking-wide">
                Estilistas expertas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
