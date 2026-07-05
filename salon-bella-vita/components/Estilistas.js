import { Instagram } from "lucide-react";
import { STYLISTS } from "./data";

export default function Estilistas() {
  return (
    <section id="estilistas" className="py-24 md:py-32 bg-neutral-900 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-rose-900/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-gold uppercase tracking-widest text-xs font-semibold mb-3">
            Nuestro equipo
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">
            Estilistas
          </h2>
          <div className="gold-divider w-24 mx-auto mb-4" />
          <p className="text-neutral-400">
            Profesionales apasionadas, en constante formación, listas para
            asesorarte.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STYLISTS.map((s) => (
            <div
              key={s.id}
              className="group bg-white/5 border border-white/10 hover:border-gold/40 rounded-3xl p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.07]"
            >
              <div
                className={`mx-auto mb-5 w-24 h-24 rounded-full bg-gradient-to-br ${s.gradient} flex items-center justify-center shadow-lg ring-4 ring-white/10 group-hover:ring-gold/30 transition-all`}
              >
                <span className="font-display text-3xl text-white font-semibold">
                  {s.initials}
                </span>
              </div>
              <h3 className="font-display text-2xl text-white mb-1">{s.name}</h3>
              <p className="text-rose-400 text-sm font-medium mb-3">{s.specialty}</p>
              <p className="text-neutral-400 text-sm leading-relaxed mb-4">{s.bio}</p>
              <div className="flex justify-center gap-3 text-neutral-500">
                <Instagram size={16} className="hover:text-gold transition-colors cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
