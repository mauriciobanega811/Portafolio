import { Hammer, Drill, CircleDashed, PaintBucket, Nut } from "lucide-react";
import { OFFERS, PRODUCTS, CATEGORIES, formatARS } from "../lib/products";

const ICONS = { Hammer, Drill, CircleDashed, PaintBucket, Nut };

const CATEGORY_MAP = CATEGORIES.reduce((acc, c) => {
  acc[c.id] = c;
  return acc;
}, {});

export default function Offers() {
  const offerProducts = OFFERS.map((offer) => {
    const product = PRODUCTS.find((p) => p.id === offer.productId);
    const discount = Math.round(
      ((offer.oldPrice - product.price) / offer.oldPrice) * 100
    );
    return { ...product, oldPrice: offer.oldPrice, discount };
  });

  return (
    <section className="bg-slate-900 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-red-600/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-red-400 ring-1 ring-red-600/40">
            Por tiempo limitado
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Ofertas de la semana
          </h2>
          <p className="mt-3 text-slate-400">
            Aprovechá estos precios especiales en productos seleccionados.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offerProducts.map((product) => {
            const Icon = ICONS[product.icon] || Hammer;
            const category = CATEGORY_MAP[product.category];
            return (
              <div
                key={product.id}
                className="relative flex flex-col overflow-hidden rounded-xl bg-slate-800 shadow-xl ring-1 ring-slate-700 transition-transform hover:-translate-y-1"
              >
                <span className="absolute left-3 top-3 z-10 rounded-md bg-red-600 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-md">
                  Oferta
                </span>
                <span className="absolute right-3 top-3 z-10 rounded-full bg-amber-500 px-2.5 py-1 text-xs font-bold text-slate-900 shadow-md">
                  -{product.discount}%
                </span>

                <div
                  className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${category.gradient}`}
                >
                  <div className="diagonal-stripes absolute inset-0 opacity-30" />
                  <Icon className="relative h-14 w-14 text-white drop-shadow" />
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <span className="text-xs font-bold uppercase tracking-wide text-amber-500">
                    {category.label}
                  </span>
                  <h3 className="mt-1 font-heading text-base font-semibold leading-snug text-white">
                    {product.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-sm text-slate-400 line-through">
                      {formatARS(product.oldPrice)}
                    </span>
                    <span className="text-xl font-bold text-amber-500">
                      {formatARS(product.price)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
