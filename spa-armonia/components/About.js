import { Heart, Users, Leaf } from "lucide-react";

export default function About() {
  return (
    <section id="nosotros" className="relative py-24 sm:py-32 bg-emerald-900 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-emerald-700/30 blur-3xl" />
        <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />
      </div>

      <div className="container-spa relative grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="section-eyebrow text-gold-400">Nuestra filosofía</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Un espacio para volver a vos
          </h2>
          <p className="mt-6 text-emerald-50/75 leading-relaxed">
            Spa Armonía nació con una idea simple: crear un refugio donde el
            tiempo se desacelera. Desde 2014 acompañamos a nuestros clientes
            en su búsqueda de equilibrio, combinando técnicas de bienestar
            ancestrales con un servicio cálido y personalizado.
          </p>
          <p className="mt-4 text-emerald-50/75 leading-relaxed">
            Nuestro equipo de terapeutas está formado en distintas
            disciplinas —masajes terapéuticos, aromaterapia, reiki y
            tratamientos faciales— y comparte una misma convicción: cada
            persona merece un momento propio de calma real.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex flex-col gap-2">
              <Heart className="text-gold-400" size={22} />
              <p className="text-sm text-emerald-50/80">
                Cuidado genuino en cada sesión
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Users className="text-gold-400" size={22} />
              <p className="text-sm text-emerald-50/80">
                Equipo de terapeutas certificados
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Leaf className="text-gold-400" size={22} />
              <p className="text-sm text-emerald-50/80">
                Ambiente natural y sereno
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square w-full max-w-md mx-auto rounded-[2.5rem] bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-900 border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-40 w-40 rounded-full bg-gold-400/20 blur-2xl" />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center px-8">
              <span className="text-6xl">🌿</span>
              <p className="font-serif text-2xl text-white">
                "Bienestar es volver a escucharte."
              </p>
              <p className="text-emerald-50/60 text-sm">— Equipo Spa Armonía</p>
            </div>
            <div className="absolute top-8 left-8 h-16 w-16 rounded-full border border-gold-400/30" />
            <div className="absolute bottom-10 right-10 h-24 w-24 rounded-full border border-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
