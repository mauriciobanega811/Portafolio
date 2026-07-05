// Catálogo de productos de Ferretería El Tornillo
// Cada producto tiene una categoría, precio en ARS, y un gradiente para su
// tarjeta visual (no usamos fotos, todo es diseño con Tailwind).

export const CATEGORIES = [
  {
    id: "manuales",
    label: "Herramientas manuales",
    icon: "Hammer",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    id: "electricas",
    label: "Herramientas eléctricas",
    icon: "Drill",
    gradient: "from-slate-700 to-slate-900",
  },
  {
    id: "electricidad",
    label: "Electricidad",
    icon: "Zap",
    gradient: "from-yellow-400 to-amber-600",
  },
  {
    id: "plomeria",
    label: "Plomería",
    icon: "Droplets",
    gradient: "from-sky-500 to-blue-700",
  },
  {
    id: "pinturas",
    label: "Pinturas y accesorios",
    icon: "PaintBucket",
    gradient: "from-rose-500 to-red-700",
  },
  {
    id: "fijaciones",
    label: "Tornillería y fijaciones",
    icon: "Bolt",
    gradient: "from-zinc-500 to-zinc-700",
  },
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Martillo carpintero 20oz",
    category: "manuales",
    price: 8500,
    icon: "Hammer",
  },
  {
    id: 2,
    name: "Set de destornilladores x6",
    category: "manuales",
    price: 6200,
    icon: "Wrench",
  },
  {
    id: 3,
    name: "Cinta métrica 5m",
    category: "manuales",
    price: 3100,
    icon: "Ruler",
  },
  {
    id: 4,
    name: "Pinza universal 8\"",
    category: "manuales",
    price: 4800,
    icon: "Wrench",
  },
  {
    id: 5,
    name: "Nivel de burbuja 60cm",
    category: "manuales",
    price: 5500,
    icon: "GitCommitHorizontal",
  },
  {
    id: 6,
    name: "Serrucho para madera 22\"",
    category: "manuales",
    price: 7200,
    icon: "Slice",
  },
  {
    id: 7,
    name: "Taladro percutor 650W",
    category: "electricas",
    price: 45000,
    icon: "Drill",
  },
  {
    id: 8,
    name: "Amoladora angular 4 1/2\"",
    category: "electricas",
    price: 38000,
    icon: "CircleDashed",
  },
  {
    id: 9,
    name: "Sierra caladora 500W",
    category: "electricas",
    price: 41000,
    icon: "Zap",
  },
  {
    id: 10,
    name: "Cable unipolar 2.5mm (x metro)",
    category: "electricidad",
    price: 850,
    icon: "Cable",
  },
  {
    id: 11,
    name: "Llave de luz combinada",
    category: "electricidad",
    price: 2400,
    icon: "ToggleLeft",
  },
  {
    id: 12,
    name: "Tomacorriente doble",
    category: "electricidad",
    price: 1900,
    icon: "Plug",
  },
  {
    id: 13,
    name: "Lámpara LED 12W",
    category: "electricidad",
    price: 2800,
    icon: "Lightbulb",
  },
  {
    id: 14,
    name: "Caño PVC 110mm (x metro)",
    category: "plomeria",
    price: 3400,
    icon: "Cylinder",
  },
  {
    id: 15,
    name: "Pegamento PVC 250ml",
    category: "plomeria",
    price: 2100,
    icon: "Droplet",
  },
  {
    id: 16,
    name: "Grifería monocomando cocina",
    category: "plomeria",
    price: 32000,
    icon: "Droplets",
  },
  {
    id: 17,
    name: "Llave de paso 1/2\"",
    category: "plomeria",
    price: 4600,
    icon: "CircleDot",
  },
  {
    id: 18,
    name: "Pintura látex interior 20L",
    category: "pinturas",
    price: 58000,
    icon: "PaintBucket",
  },
  {
    id: 19,
    name: "Esmalte sintético 1L",
    category: "pinturas",
    price: 9800,
    icon: "Paintbrush",
  },
  {
    id: 20,
    name: "Rodillo + pinceles kit",
    category: "pinturas",
    price: 4300,
    icon: "PaintbrushVertical",
  },
  {
    id: 21,
    name: "Tornillos autoperforantes x100",
    category: "fijaciones",
    price: 3600,
    icon: "Bolt",
  },
  {
    id: 22,
    name: "Bulones y tuercas surtido caja",
    category: "fijaciones",
    price: 5200,
    icon: "Nut",
  },
  {
    id: 23,
    name: "Tarugos y tornillos combo x50",
    category: "fijaciones",
    price: 2900,
    icon: "CircleGauge",
  },
];

// Productos en oferta (referencian productos existentes por id, con precio anterior)
export const OFFERS = [
  { productId: 7, oldPrice: 52000 },
  { productId: 18, oldPrice: 68000 },
  { productId: 8, oldPrice: 44000 },
  { productId: 22, oldPrice: 6800 },
];

export function formatARS(value) {
  return "$" + value.toLocaleString("es-AR");
}
