// Shared static data for services and stylists across the site.

export const SERVICE_CATEGORIES = [
  {
    id: "cabello",
    label: "Cabello",
    services: [
      { id: "corte-dama", name: "Corte dama", price: 9000, duration: "45 min" },
      { id: "corte-caballero", name: "Corte caballero", price: 6500, duration: "30 min" },
      { id: "color-completo", name: "Color completo", price: 22000, duration: "2 h" },
      { id: "mechas-balayage", name: "Mechas / Balayage", price: 28000, duration: "2 h 30 min" },
      { id: "alisado-keratina", name: "Alisado / Keratina", price: 35000, duration: "3 h" },
      { id: "peinado-eventos", name: "Peinado para eventos", price: 12000, duration: "1 h" },
    ],
  },
  {
    id: "unas",
    label: "Uñas",
    services: [
      { id: "manicura-tradicional", name: "Manicura tradicional", price: 6000, duration: "40 min" },
      { id: "semipermanente", name: "Semipermanente", price: 8500, duration: "1 h" },
      { id: "esculpidas", name: "Esculpidas", price: 14000, duration: "1 h 30 min" },
      { id: "pedicura-spa", name: "Pedicura spa", price: 9000, duration: "50 min" },
    ],
  },
  {
    id: "estetica",
    label: "Estética",
    services: [
      { id: "depilacion-cejas", name: "Depilación de cejas", price: 2500, duration: "15 min" },
      { id: "depilacion-facial", name: "Depilación facial completa", price: 6000, duration: "30 min" },
      { id: "limpieza-facial", name: "Limpieza facial profunda", price: 11000, duration: "1 h" },
      { id: "maquillaje-social", name: "Maquillaje social", price: 10000, duration: "45 min" },
    ],
  },
];

export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap((cat) =>
  cat.services.map((s) => ({ ...s, category: cat.id, categoryLabel: cat.label }))
);

export const STYLISTS = [
  {
    id: "valentina",
    name: "Valentina",
    specialty: "Color y balayage",
    bio: "Especialista en técnicas de color con más de 8 años de experiencia transformando melenas en toda la provincia.",
    initials: "VA",
    gradient: "from-rose-500 to-rose-700",
  },
  {
    id: "camila",
    name: "Camila",
    specialty: "Cortes y peinados",
    bio: "Apasionada por las tendencias, crea cortes a medida que realzan la personalidad de cada clienta.",
    initials: "CA",
    gradient: "from-neutral-800 to-rose-900",
  },
  {
    id: "sofia",
    name: "Sofía",
    specialty: "Uñas",
    bio: "Referente en nail art y esculpidas, con un ojo minucioso para el detalle y el acabado perfecto.",
    initials: "SO",
    gradient: "from-amber-500 to-rose-600",
  },
  {
    id: "rocio",
    name: "Rocío",
    specialty: "Estética facial",
    bio: "Cosmetóloga especializada en tratamientos faciales profundos y depilación de precisión.",
    initials: "RO",
    gradient: "from-rose-400 to-amber-600",
  },
];

export const ANYONE_STYLIST = {
  id: "cualquiera",
  name: "Cualquiera disponible",
  specialty: "Primera estilista libre",
  initials: "?",
};

export function formatARS(amount) {
  return `$${amount.toLocaleString("es-AR")}`;
}
