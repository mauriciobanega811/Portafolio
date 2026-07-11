import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  MessageCircle,
  Bike,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5491134401599?text=" +
  encodeURIComponent("Hola! Quisiera hacer una consulta sobre Sabores del Sur.");

export default function Contacto() {
  return (
    <section id="contacto" className="relative bg-neutral-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400">
            Contacto
          </span>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold text-amber-50">
            Te esperamos
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-amber-100/70">
            Visitanos, escribinos o pedí tu comida favorita a domicilio.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Info */}
          <div className="space-y-4">
            <InfoRow
              icon={MapPin}
              title="Dirección"
              value="Av. Belgrano 1500, Mendoza, Argentina"
            />
            <InfoRow icon={Phone} title="Teléfono" value="+54 9 11 3440-1599" />
            <InfoRow
              icon={Mail}
              title="Email"
              value="contacto@saboresdelsur.com.ar"
            />
            <InfoRow
              icon={Clock}
              title="Horarios"
              value="Martes a Domingo, 12:00 a 15:00 y 20:00 a 00:00"
            />

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-red-800 hover:bg-red-700 px-6 py-3 text-sm font-semibold text-amber-50 transition-colors duration-200"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-amber-700/40 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-amber-50 transition-colors duration-200"
              >
                <Instagram className="h-4 w-4" />
                @saboresdelsur
              </a>
            </div>

            <div className="pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-100/50">
                Delivery
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full border border-amber-700/40 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-amber-50 transition-colors duration-200"
                >
                  <Bike className="h-4 w-4" />
                  Pedir por PedidosYa
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full border border-amber-700/40 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-amber-50 transition-colors duration-200"
                >
                  <Bike className="h-4 w-4" />
                  Pedir por Rappi
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-3xl border border-amber-800/30 shadow-2xl shadow-black/40">
            <iframe
              title="Ubicación de Sabores del Sur en Mendoza, Argentina"
              src="https://maps.google.com/maps?q=Mendoza%2C%20Argentina&t=&z=13&ie=UTF8&iwloc=&output=embed"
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

function InfoRow({ icon: Icon, title, value }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-amber-800/30 bg-white/5 p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500/15">
        <Icon className="h-5 w-5 text-amber-400" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-100/50">
          {title}
        </p>
        <p className="mt-1 font-medium text-amber-50">{value}</p>
      </div>
    </div>
  );
}
