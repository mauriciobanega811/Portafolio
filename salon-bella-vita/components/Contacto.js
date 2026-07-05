import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_HREF =
  "https://wa.me/5492610000000?text=" +
  encodeURIComponent("Hola Bella Vita! Quisiera hacer una consulta.");

export default function Contacto() {
  return (
    <section id="contacto" className="py-24 md:py-32 bg-neutral-900 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-rose-800/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-gold uppercase tracking-widest text-xs font-semibold mb-3">
            Visitanos
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">
            Contacto
          </h2>
          <div className="gold-divider w-24 mx-auto mb-4" />
          <p className="text-neutral-400">
            Estamos para ayudarte a lucir tu mejor versión.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <div className="space-y-5">
            <InfoCard icon={MapPin} title="Dirección">
              Calle Colón 800, Mendoza, Argentina
            </InfoCard>
            <InfoCard icon={Phone} title="Teléfono">
              +54 9 261 000-0000
            </InfoCard>
            <InfoCard icon={Mail} title="Email">
              hola@bellavita.com.ar
            </InfoCard>
            <InfoCard icon={Clock} title="Horarios">
              Martes a Sábado de 9:00 a 19:00 hs
              <br />
              Domingos y lunes cerrado
            </InfoCard>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-5 py-3 rounded-full transition-colors"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-gold hover:text-gold text-white text-sm font-medium px-5 py-3 rounded-full transition-colors"
              >
                <Instagram size={16} />
                Instagram
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-gold hover:text-gold text-white text-sm font-medium px-5 py-3 rounded-full transition-colors"
              >
                <span className="font-semibold text-sm">TikTok</span>
              </a>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl min-h-[320px]">
            <iframe
              title="Ubicación Bella Vita en Mendoza, Argentina"
              src="https://www.google.com/maps?q=Mendoza,Argentina&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-gold/30 transition-colors">
      <div className="w-10 h-10 rounded-full bg-rose-600/20 flex items-center justify-center flex-shrink-0">
        <Icon size={18} className="text-rose-400" />
      </div>
      <div>
        <p className="text-white font-medium mb-0.5">{title}</p>
        <p className="text-neutral-400 text-sm leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
