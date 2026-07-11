// Shared project data for "La Cuadra" — one entry per building, in display
// order. `code` points at the corresponding subdirectory of the public
// Portafolio repo. Kept intentionally flat/plain so it's easy to edit later
// without touching any of the 3D or layout code that consumes it.
export const PROJECTS = [
  {
    name: "Ferretería El Tornillo",
    desc: "Catálogo de productos filtrable con cotizador flotante que arma un pedido y lo envía por WhatsApp.",
    tags: ["Next.js", "Cotizador", "WhatsApp"],
    demo: "https://ferreteria-el-tornillo.vercel.app",
    code: "https://github.com/mauriciobanega811/Portafolio/tree/main/ferreteria-el-tornillo",
    accent: "#f5a623",
  },
  {
    name: "Spa Armonía",
    desc: "Turnero de citas con calendario, franjas horarias con disponibilidad simulada y confirmación instantánea.",
    tags: ["Next.js", "Turnero", "Calendario"],
    demo: "https://spa-armonia.vercel.app",
    code: "https://github.com/mauriciobanega811/Portafolio/tree/main/spa-armonia",
    accent: "#34d399",
  },
  {
    name: "Salón Bella Vita",
    desc: "Reserva de turnos con selección de estilista, cada una con su propia disponibilidad horaria.",
    tags: ["Next.js", "Turnero", "Multi-staff"],
    demo: "https://salon-bella-vita.vercel.app",
    code: "https://github.com/mauriciobanega811/Portafolio/tree/main/salon-bella-vita",
    accent: "#fb7185",
  },
  {
    name: "Restaurante Sabores del Sur",
    desc: "Reserva de mesas con control de cupo simulado y código de confirmación único por reserva.",
    tags: ["Next.js", "Reservas", "Menú digital"],
    demo: "https://restaurante-sabores-del-sur.vercel.app",
    code: "https://github.com/mauriciobanega811/Portafolio/tree/main/restaurante-sabores-del-sur",
    accent: "#f43f5e",
  },
  {
    name: "Gimnasio PowerFit",
    desc: "Agenda semanal de clases filtrable por día y disciplina, con reserva de clase de prueba y cupos en tiempo real.",
    tags: ["Next.js", "Agenda", "Reservas"],
    demo: "https://gimnasio-powerfit.vercel.app",
    code: "https://github.com/mauriciobanega811/Portafolio/tree/main/gimnasio-powerfit",
    accent: "#a3e635",
  },
];
