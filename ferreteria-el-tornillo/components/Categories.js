import {
  Hammer,
  Drill,
  Zap,
  Droplets,
  PaintBucket,
  Bolt,
} from "lucide-react";
import { CATEGORIES } from "../lib/products";

const ICONS = { Hammer, Drill, Zap, Droplets, PaintBucket, Bolt };

export default function Categories() {
  return (
    <section className="bg-slate-100 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-slate-900 sm:text-4xl">
            Categorías destacadas
          </h2>
          <p className="mt-3 text-slate-600">
            Encontrá todo lo que necesitás organizado por rubro, con stock
            permanente y asesoramiento personalizado.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat) => {
            const Icon = ICONS[cat.icon];
            return (
              <a
                key={cat.id}
                href="#productos"
                className="group flex flex-col items-center rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${cat.gradient} shadow-md transition-transform group-hover:scale-110`}
                >
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <span className="text-sm font-bold uppercase tracking-wide text-slate-800 group-hover:text-amber-600">
                  {cat.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
