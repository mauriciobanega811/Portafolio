"use client";

import { useState } from "react";
import { Scissors, Sparkles, Gem, Clock, ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES, formatARS } from "./data";

const ICONS = {
  cabello: Scissors,
  unas: Gem,
  estetica: Sparkles,
};

export default function Servicios() {
  const [activeTab, setActiveTab] = useState(SERVICE_CATEGORIES[0].id);
  const active = SERVICE_CATEGORIES.find((c) => c.id === activeTab);

  return (
    <section id="servicios" className="py-24 md:py-32 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-rose-600 uppercase tracking-widest text-xs font-semibold mb-3">
            Nuestro menú
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-neutral-900 mb-4">
            Servicios
          </h2>
          <div className="gold-divider w-24 mx-auto mb-4" />
          <p className="text-neutral-500">
            Elegí la categoría y descubrí todo lo que tenemos para vos.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {SERVICE_CATEGORIES.map((cat) => {
            const Icon = ICONS[cat.id];
            const isActive = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? "bg-rose-600 border-rose-600 text-white shadow-lg shadow-rose-600/25"
                    : "bg-white border-neutral-200 text-neutral-600 hover:border-rose-300 hover:text-rose-600"
                }`}
              >
                <Icon size={16} />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {active.services.map((s, idx) => (
            <div
              key={s.id}
              className="group bg-white rounded-2xl p-6 border border-neutral-100 hover:border-rose-200 shadow-sm hover:shadow-xl hover:shadow-rose-100 transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-display text-2xl text-neutral-900 group-hover:text-rose-600 transition-colors">
                  {s.name}
                </h3>
                <span className="font-display text-2xl text-rose-600 font-semibold whitespace-nowrap ml-3">
                  {formatARS(s.price)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-neutral-400 text-xs">
                  <Clock size={14} />
                  {s.duration}
                </span>
                <a
                  href="#reservar"
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Reservar <ArrowRight size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
