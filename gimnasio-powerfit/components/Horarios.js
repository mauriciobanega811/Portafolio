"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Clock,
  User,
  X,
  CheckCircle2,
  CalendarDays,
  Users,
  Trash2,
  Filter,
} from "lucide-react";
import { DIAS, TIPOS_CLASE, HORARIOS_INICIALES } from "@/lib/schedule-data";

const STORAGE_KEY = "powerfit_mis_clases_reservadas";

function loadBookings() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveBookings(bookings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // localStorage unavailable (private mode, etc.) — fail silently
  }
}

export default function Horarios() {
  const [clases, setClases] = useState(HORARIOS_INICIALES);
  const [diaActivo, setDiaActivo] = useState("Todos");
  const [tipoActivo, setTipoActivo] = useState("Todos");
  const [claseSeleccionada, setClaseSeleccionada] = useState(null);
  const [reservas, setReservas] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  const [form, setForm] = useState({ nombre: "", telefono: "", email: "" });
  const [formError, setFormError] = useState("");
  const [confirmada, setConfirmada] = useState(null);

  useEffect(() => {
    setReservas(loadBookings());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveBookings(reservas);
  }, [reservas, hydrated]);

  const clasesFiltradas = useMemo(() => {
    return clases.filter((c) => {
      const matchDia = diaActivo === "Todos" || c.day === diaActivo;
      const matchTipo = tipoActivo === "Todos" || c.className === tipoActivo;
      return matchDia && matchTipo;
    });
  }, [clases, diaActivo, tipoActivo]);

  function abrirReserva(clase) {
    if (clase.spotsLeft <= 0) return;
    setClaseSeleccionada(clase);
    setConfirmada(null);
    setFormError("");
    setForm({ nombre: "", telefono: "", email: "" });
  }

  function cerrarModal() {
    setClaseSeleccionada(null);
    setConfirmada(null);
    setFormError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nombre.trim() || !form.telefono.trim() || !form.email.trim()) {
      setFormError("Completá todos los campos para reservar tu clase.");
      return;
    }
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!emailValido) {
      setFormError("Ingresá un email válido.");
      return;
    }

    const clase = claseSeleccionada;

    // Decrementar spotsLeft en el estado de clases
    setClases((prev) =>
      prev.map((c) =>
        c.id === clase.id
          ? { ...c, spotsLeft: Math.max(0, c.spotsLeft - 1) }
          : c
      )
    );

    const nuevaReserva = {
      bookingId: `${clase.id}-${Date.now()}`,
      classId: clase.id,
      day: clase.day,
      time: clase.time,
      className: clase.className,
      instructor: clase.instructor,
      nombre: form.nombre.trim(),
      telefono: form.telefono.trim(),
      email: form.email.trim(),
      creadoEn: new Date().toISOString(),
    };

    setReservas((prev) => [...prev, nuevaReserva]);
    setConfirmada(nuevaReserva);
    setFormError("");
  }

  function cancelarReserva(bookingId) {
    const reserva = reservas.find((r) => r.bookingId === bookingId);
    setReservas((prev) => prev.filter((r) => r.bookingId !== bookingId));

    if (reserva) {
      setClases((prev) =>
        prev.map((c) =>
          c.id === reserva.classId
            ? { ...c, spotsLeft: c.spotsLeft + 1 }
            : c
        )
      );
    }
  }

  return (
    <section id="horarios" className="relative bg-neutral-900/40 py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime-400/40 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-heading text-sm uppercase tracking-widest text-lime-400">
            Agenda semanal
          </span>
          <h2 className="mt-3 font-heading text-4xl leading-tight text-white sm:text-5xl">
            HORARIOS Y RESERVA DE CLASES
          </h2>
          <p className="mt-4 text-lg text-neutral-400">
            Elegí el día y la disciplina, reservá tu clase de prueba gratis y
            listo. Sin vueltas.
          </p>
        </div>

        {/* Filtros */}
        <div className="mt-10 space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setDiaActivo("Todos")}
              className={`rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wide transition-all ${
                diaActivo === "Todos"
                  ? "bg-lime-400 text-neutral-950"
                  : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
              }`}
            >
              Todos
            </button>
            {DIAS.map((dia) => (
              <button
                key={dia}
                onClick={() => setDiaActivo(dia)}
                className={`rounded-full px-4 py-2 text-sm font-bold uppercase tracking-wide transition-all ${
                  diaActivo === dia
                    ? "bg-lime-400 text-neutral-950"
                    : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
                }`}
              >
                {dia}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Filter size={18} className="shrink-0 text-neutral-500" />
            <select
              value={tipoActivo}
              onChange={(e) => setTipoActivo(e.target.value)}
              className="w-full max-w-xs rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white outline-none transition-colors focus:border-lime-400 sm:w-auto"
            >
              <option value="Todos">Todas las disciplinas</option>
              {TIPOS_CLASE.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid de clases */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clasesFiltradas.length === 0 && (
            <p className="col-span-full rounded-xl border border-dashed border-neutral-700 py-12 text-center text-neutral-500">
              No hay clases para ese filtro. Probá con otro día o disciplina.
            </p>
          )}

          {clasesFiltradas.map((clase) => {
            const completo = clase.spotsLeft <= 0;
            const pocosLugares = clase.spotsLeft > 0 && clase.spotsLeft <= 3;
            return (
              <button
                key={clase.id}
                onClick={() => abrirReserva(clase)}
                disabled={completo}
                className={`group relative flex flex-col rounded-2xl border p-5 text-left transition-all duration-200 ${
                  completo
                    ? "cursor-not-allowed border-neutral-800 bg-neutral-900/30 opacity-60"
                    : "border-neutral-800 bg-neutral-900/60 hover:-translate-y-1 hover:border-lime-400/60 hover:shadow-lg hover:shadow-lime-400/5"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="rounded-md bg-neutral-800 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-lime-400">
                    {clase.day}
                  </span>
                  {completo ? (
                    <span className="rounded-md bg-red-500/10 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-red-400">
                      Completo
                    </span>
                  ) : pocosLugares ? (
                    <span className="rounded-md bg-orange-500/10 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-orange-400">
                      ¡Últimos lugares!
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 font-heading text-2xl text-white">
                  {clase.className}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-sm text-neutral-400">
                  <Clock size={16} className="text-lime-400" />
                  {clase.time} hs
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-sm text-neutral-400">
                  <User size={16} className="text-lime-400" />
                  {clase.instructor}
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-sm text-neutral-400">
                  <Users size={16} className="text-lime-400" />
                  {completo
                    ? "Sin cupos disponibles"
                    : `${clase.spotsLeft} lugar${clase.spotsLeft === 1 ? "" : "es"} disponible${clase.spotsLeft === 1 ? "" : "s"}`}
                </div>

                {!completo && (
                  <span className="mt-4 inline-flex items-center justify-center rounded-full bg-lime-400/10 py-2 text-sm font-bold uppercase tracking-wide text-lime-400 transition-colors group-hover:bg-lime-400 group-hover:text-neutral-950">
                    Reservar clase de prueba
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Mis clases reservadas */}
        <div className="mt-16 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <CalendarDays className="text-lime-400" size={24} />
            <h3 className="font-heading text-2xl text-white sm:text-3xl">
              MIS CLASES RESERVADAS
            </h3>
          </div>

          {!hydrated ? null : reservas.length === 0 ? (
            <p className="mt-4 text-neutral-500">
              Todavía no reservaste ninguna clase. Elegí un horario arriba
              para agendar tu clase de prueba gratis.
            </p>
          ) : (
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reservas.map((r) => (
                <li
                  key={r.bookingId}
                  className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-950 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-lime-400/10 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-lime-400">
                      {r.day} · {r.time} hs
                    </span>
                  </div>
                  <p className="mt-3 font-heading text-lg text-white">
                    {r.className}
                  </p>
                  <p className="text-sm text-neutral-400">
                    Instructor/a: {r.instructor}
                  </p>
                  <p className="mt-2 text-sm text-neutral-500">
                    Reservado a nombre de{" "}
                    <span className="text-neutral-300">{r.nombre}</span>
                  </p>
                  <button
                    onClick={() => cancelarReserva(r.bookingId)}
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-red-500/30 py-2 text-sm font-bold uppercase tracking-wide text-red-400 transition-colors hover:bg-red-500/10"
                  >
                    <Trash2 size={16} />
                    Cancelar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Modal de reserva */}
      {claseSeleccionada && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={cerrarModal}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-950 p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={cerrarModal}
              className="absolute right-4 top-4 text-neutral-500 transition-colors hover:text-white"
              aria-label="Cerrar"
            >
              <X size={22} />
            </button>

            {confirmada ? (
              <div className="flex flex-col items-center py-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-lime-400/10">
                  <CheckCircle2 size={36} className="text-lime-400" />
                </div>
                <h3 className="mt-5 font-heading text-2xl text-white">
                  ¡RESERVA CONFIRMADA!
                </h3>
                <p className="mt-3 text-neutral-400">
                  Reservaste tu clase de prueba gratis de{" "}
                  <span className="font-semibold text-lime-400">
                    {confirmada.className}
                  </span>{" "}
                  el <span className="text-white">{confirmada.day}</span> a
                  las <span className="text-white">{confirmada.time} hs</span>
                  . Te contactaremos a {confirmada.telefono} para confirmar
                  tu lugar.
                </p>
                <p className="mt-4 text-sm text-neutral-500">
                  La encontrás en la lista "Mis clases reservadas".
                </p>
                <button
                  onClick={cerrarModal}
                  className="mt-6 w-full rounded-full bg-lime-400 py-3 text-sm font-bold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-lime-300"
                >
                  Listo
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-heading text-2xl text-white sm:text-3xl">
                  RESERVAR CLASE DE PRUEBA
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-neutral-400">
                  <span className="rounded-md bg-neutral-800 px-2.5 py-1 font-semibold text-lime-400">
                    {claseSeleccionada.className}
                  </span>
                  <span>
                    {claseSeleccionada.day} · {claseSeleccionada.time} hs ·{" "}
                    {claseSeleccionada.instructor}
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-400">
                      Nombre y apellido
                    </label>
                    <input
                      type="text"
                      value={form.nombre}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, nombre: e.target.value }))
                      }
                      placeholder="Juan Pérez"
                      className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-lime-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-400">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      value={form.telefono}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, telefono: e.target.value }))
                      }
                      placeholder="261 555-0000"
                      className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-lime-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-neutral-400">
                      Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="juan@email.com"
                      className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-lime-400"
                    />
                  </div>

                  {formError && (
                    <p className="text-sm font-semibold text-red-400">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-lime-400 py-3 text-sm font-bold uppercase tracking-wide text-neutral-950 transition-all hover:bg-lime-300 active:scale-95"
                  >
                    Reservar clase de prueba gratis
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
