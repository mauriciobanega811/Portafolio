"use client";

import { useState } from "react";
import {
  Salad,
  Beef,
  IceCreamCone,
  GlassWater,
  Flame,
} from "lucide-react";

const formatARS = (n) => `$${n.toLocaleString("es-AR")}`;

const categories = [
  {
    id: "entradas",
    label: "Entradas",
    icon: Salad,
    items: [
      {
        name: "Provoleta a la parrilla",
        desc: "Queso provolone a la parrilla con orégano y aceite de oliva",
        price: 7500,
      },
      {
        name: "Empanadas criollas (x3)",
        desc: "Carne cortada a cuchillo, cebolla y especias, al horno de barro",
        price: 4800,
      },
      {
        name: "Tabla de fiambres regionales",
        desc: "Selección de embutidos y quesos de la región de Cuyo",
        price: 9500,
      },
    ],
  },
  {
    id: "principales",
    label: "Principales",
    icon: Beef,
    items: [
      {
        name: "Bife de chorizo con papas rústicas",
        desc: "Corte premium a la parrilla, papas doradas al romero",
        price: 16500,
      },
      {
        name: "Locro tradicional",
        desc: "Guiso de maíz, zapallo, porotos y carne, receta de la abuela",
        price: 12000,
      },
      {
        name: "Cordero patagónico al asador",
        desc: "Cocción lenta a fuego de leña durante seis horas",
        price: 19000,
      },
      {
        name: "Risotto de hongos",
        desc: "Arroz cremoso con hongos de estación y parmesano",
        price: 13500,
      },
      {
        name: "Trucha a la parrilla",
        desc: "Trucha patagónica con manteca de hierbas y limón",
        price: 15000,
      },
    ],
  },
  {
    id: "postres",
    label: "Postres",
    icon: IceCreamCone,
    items: [
      {
        name: "Flan casero con dulce de leche",
        desc: "Receta tradicional con crema y dulce de leche artesanal",
        price: 4500,
      },
      {
        name: "Panqueques con dulce de leche",
        desc: "Panqueques finos rellenos, servidos tibios",
        price: 4200,
      },
      {
        name: "Volcan de chocolate",
        desc: "Bizcocho tibio de chocolate con centro líquido y helado",
        price: 5500,
      },
    ],
  },
  {
    id: "bebidas",
    label: "Bebidas",
    icon: GlassWater,
    items: [
      {
        name: "Malbec de la casa (copa)",
        desc: "Selección de bodegas mendocinas, cosecha propia",
        price: 3800,
      },
      {
        name: "Cerveza artesanal",
        desc: "Producción local, variedad rubia o IPA",
        price: 3200,
      },
      {
        name: "Limonada casera",
        desc: "Limón, menta fresca y un toque de jengibre",
        price: 2500,
      },
    ],
  },
];

export default function Menu() {
  const [active, setActive] = useState(categories[0].id);
  const current = categories.find((c) => c.id === active);

  return (
    <section id="menu" className="relative bg-amber-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-800/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-red-800">
            <Flame className="h-3.5 w-3.5" />
            Nuestra carta
          </span>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold text-neutral-900">
            Un menú con identidad regional
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-neutral-600">
            Ingredientes de estación, técnicas de cocina de autor y el sabor
            inconfundible del sur argentino en cada plato.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? "bg-red-800 border-red-800 text-amber-50 shadow-lg shadow-red-900/20 scale-105"
                    : "bg-white border-amber-200 text-neutral-700 hover:border-red-300 hover:text-red-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Items */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {current.items.map((item) => (
            <div
              key={item.name}
              className="group flex items-start justify-between gap-4 rounded-2xl border border-amber-200/70 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 hover:border-amber-400/60"
            >
              <div>
                <h3 className="font-serif text-xl font-semibold text-neutral-900 group-hover:text-red-800 transition-colors">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm text-neutral-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="shrink-0 rounded-full bg-amber-900/5 px-4 py-2 font-serif text-lg font-semibold text-amber-900">
                {formatARS(item.price)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
