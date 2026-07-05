import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle } from "lucide-react";
import { buildWhatsappLink } from "@/lib/whatsapp";

export default function Contacto() {
  return (
    <section id="contacto" className="relative bg-neutral-900/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-heading text-sm uppercase tracking-widest text-lime-400">
            Contacto
          </span>
          <h2 className="mt-3 font-heading text-4xl leading-tight text-white sm:text-5xl">
            VENÍ A CONOCERNOS
          </h2>
          <p className="mt-4 text-lg text-neutral-400">
            Te esperamos en Mendoza. Escribinos o pasá directamente por el
            gimnasio.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="flex items-start gap-4 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400">
                <MapPin size={22} />
              </span>
              <div>
                <p className="font-heading text-lg text-white">Dirección</p>
                <p className="text-neutral-400">Av. Libertador 900, Mendoza, Argentina</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400">
                <Phone size={22} />
              </span>
              <div>
                <p className="font-heading text-lg text-white">Teléfono</p>
                <p className="text-neutral-400">+54 9 261 000-0000</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400">
                <Mail size={22} />
              </span>
              <div>
                <p className="font-heading text-lg text-white">Email</p>
                <p className="text-neutral-400">info@powerfitmendoza.com.ar</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400">
                <Clock size={22} />
              </span>
              <div>
                <p className="font-heading text-lg text-white">
                  Horarios de atención
                </p>
                <p className="text-neutral-400">Lunes a viernes: 6:00 a 23:00</p>
                <p className="text-neutral-400">Sábados: 8:00 a 14:00</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <a
                href={buildWhatsappLink(
                  "¡Hola PowerFit! Quiero consultar sobre el gimnasio."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-neutral-950 transition-all hover:bg-lime-300 hover:scale-105 active:scale-95"
              >
                <MessageCircle size={18} strokeWidth={2.5} />
                WhatsApp
              </a>
              <a
                href="https://instagram.com/powerfitmendoza"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-neutral-700 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all hover:border-lime-400 hover:text-lime-400 hover:scale-105 active:scale-95"
              >
                <Instagram size={18} strokeWidth={2.5} />
                Instagram
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-neutral-800">
            <iframe
              title="Ubicación PowerFit en Mendoza, Argentina"
              src="https://www.google.com/maps?q=Mendoza,Argentina&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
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
