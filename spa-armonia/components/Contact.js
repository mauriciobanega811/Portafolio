import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5492610000000?text=" +
  encodeURIComponent("Hola! Quisiera consultar por un turno en Spa Armonía.");

export default function Contact() {
  return (
    <section id="contacto" className="relative py-24 sm:py-32 bg-stone-50">
      <div className="container-spa">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-eyebrow">Estamos para ayudarte</span>
          <h2 className="section-title">Contacto</h2>
          <p className="mt-5 text-emerald-900/65 leading-relaxed">
            Escribinos, llamanos o visitanos. Va a ser un placer recibirte.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div className="card-soft p-8 sm:p-10 space-y-6">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-700/10 text-emerald-700">
                <MapPin size={20} />
              </span>
              <div>
                <p className="font-medium text-emerald-900">Dirección</p>
                <p className="text-sm text-emerald-900/60 mt-0.5">
                  Calle Las Heras 500, Mendoza, Argentina
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-700/10 text-emerald-700">
                <Phone size={20} />
              </span>
              <div>
                <p className="font-medium text-emerald-900">Teléfono</p>
                <p className="text-sm text-emerald-900/60 mt-0.5">+54 9 261 000-0000</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-700/10 text-emerald-700">
                <Mail size={20} />
              </span>
              <div>
                <p className="font-medium text-emerald-900">Email</p>
                <p className="text-sm text-emerald-900/60 mt-0.5">
                  hola@spaarmonia.com.ar
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-700/10 text-emerald-700">
                <Clock size={20} />
              </span>
              <div>
                <p className="font-medium text-emerald-900">Horarios</p>
                <p className="text-sm text-emerald-900/60 mt-0.5">
                  Martes a Sábado, 10:00 a 20:00 hs
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-700/10 text-emerald-700">
                <Instagram size={20} />
              </span>
              <div>
                <p className="font-medium text-emerald-900">Instagram</p>
                <a
                  href="https://instagram.com/spaarmonia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-emerald-700 hover:text-emerald-800 mt-0.5 inline-block transition-colors"
                >
                  @spaarmonia
                </a>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full mt-2"
            >
              <MessageCircle size={18} />
              Escribinos por WhatsApp
            </a>
          </div>

          <div className="card-soft overflow-hidden min-h-[360px] lg:min-h-full">
            <iframe
              title="Ubicación Spa Armonía en Mendoza"
              src="https://www.google.com/maps?q=Mendoza,Argentina&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "360px" }}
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
