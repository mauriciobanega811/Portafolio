"use client";

import { useState } from "react";
import {
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ClipboardList,
} from "lucide-react";
import { useQuote } from "./QuoteContext";
import { formatARS } from "../lib/products";
import { buildWhatsAppLink } from "../lib/constants";

export default function QuotePanel() {
  const { items, setQty, removeItem, clearQuote, itemCount, total } =
    useQuote();
  const [open, setOpen] = useState(false);

  function buildMessage() {
    const lines = items.map(
      (i) =>
        `• ${i.name} x${i.qty} = ${formatARS(i.qty * i.price)}`
    );
    const header = "Hola! Quiero pedir la siguiente cotización:";
    const footer = `Total estimado: ${formatARS(total)}`;
    return [header, "", ...lines, "", footer].join("\n");
  }

  function handleSendWhatsApp() {
    if (items.length === 0) return;
    const link = buildWhatsAppLink(buildMessage());
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <div id="cotizador" className="scroll-mt-24">
      {/* Botón flotante */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-amber-600 px-5 py-4 text-white shadow-2xl shadow-amber-900/40 transition-transform hover:scale-105 hover:bg-amber-500"
        aria-label="Abrir mi cotización"
      >
        <div className="relative">
          <ShoppingCart className="h-6 w-6" />
          {itemCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white ring-2 ring-amber-600">
              {itemCount}
            </span>
          )}
        </div>
        <span className="hidden font-bold uppercase tracking-wide sm:inline">
          Mi cotización
        </span>
      </button>

      {/* Overlay + Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-5 py-4">
              <div className="flex items-center gap-2 text-white">
                <ClipboardList className="h-5 w-5 text-amber-500" />
                <h3 className="font-heading text-lg font-bold uppercase tracking-wide">
                  Mi cotización
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-slate-300 hover:bg-slate-800 hover:text-white"
                aria-label="Cerrar cotización"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-slate-500">
                  <ShoppingCart className="mb-3 h-10 w-10 text-slate-300" />
                  <p className="font-semibold">Tu cotización está vacía</p>
                  <p className="mt-1 text-sm">
                    Agregá productos desde el catálogo para armar tu pedido.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-900">
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm text-amber-600">
                          {formatARS(item.price)} c/u
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex items-center rounded-md border border-slate-300">
                            <button
                              type="button"
                              onClick={() =>
                                setQty(item.id, item.qty - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-100"
                              aria-label="Restar cantidad"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-sm font-semibold tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setQty(item.id, item.qty + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-100"
                              aria-label="Sumar cantidad"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Quitar
                          </button>
                        </div>
                      </div>
                      <p className="whitespace-nowrap text-sm font-bold text-slate-900">
                        {formatARS(item.qty * item.price)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-heading text-base font-bold uppercase tracking-wide text-slate-700">
                    Total
                  </span>
                  <span className="text-2xl font-bold text-slate-900">
                    {formatARS(total)}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="flex items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md transition-colors hover:bg-green-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enviar cotización por WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={clearQuote}
                    className="flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-slate-600 transition-colors hover:bg-slate-100"
                  >
                    <Trash2 className="h-4 w-4" />
                    Vaciar cotización
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
