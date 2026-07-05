import { Flame, Sparkles, Droplets, Sun, Waves, HandHeart } from "lucide-react";

export const services = [
  {
    id: "masaje-descontracturante",
    name: "Masaje descontracturante",
    duration: "50 min",
    price: 18000,
    description:
      "Técnica de presión profunda que libera tensiones acumuladas en cuello, espalda y hombros.",
    icon: HandHeart,
  },
  {
    id: "piedras-calientes",
    name: "Piedras calientes",
    duration: "60 min",
    price: 22000,
    description:
      "Piedras volcánicas tibias que relajan músculos profundos y equilibran la energía corporal.",
    icon: Flame,
  },
  {
    id: "aromaterapia-relajante",
    name: "Aromaterapia relajante",
    duration: "45 min",
    price: 16000,
    description:
      "Aceites esenciales puros combinados con masaje suave para calmar cuerpo y mente.",
    icon: Droplets,
  },
  {
    id: "facial-hidratante-premium",
    name: "Facial hidratante premium",
    duration: "50 min",
    price: 20000,
    description:
      "Limpieza profunda, exfoliación e hidratación intensiva para una piel luminosa.",
    icon: Sparkles,
  },
  {
    id: "circuito-spa",
    name: "Circuito spa",
    duration: "90 min",
    price: 25000,
    description:
      "Sauna finlandés e hidromasaje en un recorrido sensorial completo de bienestar.",
    icon: Waves,
  },
  {
    id: "reiki-equilibrio",
    name: "Reiki y equilibrio energético",
    duration: "40 min",
    price: 15000,
    description:
      "Sesión de sanación energética que armoniza cuerpo, mente y espíritu.",
    icon: Sun,
  },
];

export function formatARS(amount) {
  return "$" + amount.toLocaleString("es-AR");
}
