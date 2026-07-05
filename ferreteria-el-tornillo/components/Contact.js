import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook } from "lucide-react";
import { buildWhatsAppLink } from "../lib/constants";

export default function Contact() {
  const whatsappHref = buildWhatsAppLink(
    "Hola! Me quiero contactar con Ferretería El Tornillo."
  );

  return (
    <section id="contacto" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-slate-900 sm:text-4xl">
            Contacto
          </h2>
          <p className="mt-3 text-slate-600">
            Visitanos, llamanos o escribinos. Estamos para ayudarte con tu
            próximo proyecto.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-amber-600 text-white">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-slate-900">
                  Dirección
                </h3>
                <p className="mt-1 text-slate-600">
                  Av. San Martín 1234, Mendoza, Argentina
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-amber-600 text-white">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-slate-900">
                  Teléfono
                </h3>
                <p className="mt-1 text-slate-600">(261) 000-0000</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-amber-600 text-white">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-slate-900">
                  Email
                </h3>
                <p className="mt-1 text-slate-600">
                  contacto@ferreteriaeltornillo.com.ar
                </p>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-md bg-green-600 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md transition-colors hover:bg-green-700"
            >
              <MessageCircle className="h-4 w-4" />
              Escribinos por WhatsApp
            </a>

            <div className="flex items-center gap-4 pt-2">
              <span className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Seguinos:
              </span>
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-amber-600 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-amber-600 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
            <iframe
              title="Ubicación en el mapa - Mendoza, Argentina"
              src="https://www.google.com/maps?q=Mendoza,+Argentina&output=embed"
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
