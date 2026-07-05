"use client";

import { useMemo, useState } from "react";
import {
  Hammer,
  Wrench,
  Ruler,
  GitCommitHorizontal,
  Slice,
  Drill,
  CircleDashed,
  Zap,
  Cable,
  ToggleLeft,
  Plug,
  Lightbulb,
  Droplet,
  Droplets,
  CircleDot,
  PaintBucket,
  Paintbrush,
  PaintbrushVertical,
  Bolt,
  Nut,
  CircleGauge,
  Cylinder,
  Plus,
  Minus,
  ShoppingCart,
  Check,
} from "lucide-react";
import { CATEGORIES, PRODUCTS, formatARS } from "../lib/products";
import { useQuote } from "./QuoteContext";

const ICONS = {
  Hammer,
  Wrench,
  Ruler,
  GitCommitHorizontal,
  Slice,
  Drill,
  CircleDashed,
  Zap,
  Cable,
  ToggleLeft,
  Plug,
  Lightbulb,
  Droplet,
  Droplets,
  CircleDot,
  PaintBucket,
  Paintbrush,
  PaintbrushVertical,
  Bolt,
  Nut,
  CircleGauge,
  Cylinder,
};

const CATEGORY_MAP = CATEGORIES.reduce((acc, c) => {
  acc[c.id] = c;
  return acc;
}, {});

function ProductCard({ product }) {
  const { addItem } = useQuote();
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const category = CATEGORY_MAP[product.category];
  const Icon = ICONS[product.icon] || Wrench;

  function handleAdd() {
    addItem(product, qty);
    setJustAdded(true);
    setQty(1);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div
        className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${category.gradient}`}
      >
        <div className="diagonal-stripes absolute inset-0 opacity-30" />
        <Icon className="relative h-14 w-14 text-white drop-shadow" />
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-800">
          {category.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-heading text-base font-semibold leading-snug text-slate-900">
          {product.name}
        </h3>
        <p className="mt-2 text-xl font-bold text-amber-600">
          {formatARS(product.price)}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-4">
          <div className="flex items-center rounded-md border border-slate-300">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-9 w-9 items-center justify-center text-slate-600 transition-colors hover:bg-slate-100"
              aria-label="Restar cantidad"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center text-sm font-semibold tabular-nums">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="flex h-9 w-9 items-center justify-center text-slate-600 transition-colors hover:bg-slate-100"
              aria-label="Sumar cantidad"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-bold uppercase tracking-wide text-white transition-colors ${
              justAdded
                ? "bg-green-600"
                : "bg-slate-900 hover:bg-amber-600"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Agregado
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                Agregar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState("todos");

  const filtered = useMemo(() => {
    if (activeCategory === "todos") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="productos" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-slate-900 sm:text-4xl">
            Catálogo de productos
          </h2>
          <p className="mt-3 text-slate-600">
            Filtrá por categoría, elegí la cantidad y armá tu cotización en
            segundos.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveCategory("todos")}
            className={`rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wide transition-colors ${
              activeCategory === "todos"
                ? "bg-amber-600 text-white shadow-md"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Todos
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wide transition-colors ${
                activeCategory === cat.id
                  ? "bg-amber-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-slate-500">
            No hay productos en esta categoría por el momento.
          </p>
        )}
      </div>
    </section>
  );
}
