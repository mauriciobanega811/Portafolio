"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Clock,
  Users,
  Minus,
  Plus,
  User,
  Phone,
  MessageSquare,
  CheckCircle2,
  Ban,
  Trash2,
  PartyPopper,
} from "lucide-react";

const STORAGE_KEY = "sabores-del-sur:reservas";

const LUNCH_SLOTS = ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00"];
const DINNER_SLOTS = [
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
  "23:00",
  "23:30",
];

function pad(n) {
  return String(n).length < 2 ? `0${n}` : `${n}`;
}

function toISODate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function formatDateLabel(isoDate) {
  const d = new Date(`${isoDate}T00:00:00`);
  const label = d.toLocaleDateString("es-AR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function buildNext14Days() {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(toISODate(d));
  }
  return days;
}

/**
 * Deterministic pseudo-random generator seeded by a string, so that the
 * "unavailable" slots for a given date stay stable across re-renders instead
 * of reshuffling on every interaction (which would feel buggy to a user).
 */
function seededRandom(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i);
    h |= 0;
  }
  return function next() {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    return (h % 1000) / 1000;
  };
}

function getUnavailableSlots(isoDate) {
  const allSlots = [...LUNCH_SLOTS, ...DINNER_SLOTS];
  const rand = seededRandom(isoDate);
  const unavailable = new Set();
  // Simulate real capacity: knock out roughly 3-5 random slots per day.
  const count = 3 + Math.floor(rand() * 3);
  let guard = 0;
  while (unavailable.size < count && guard < 100) {
    guard++;
    const idx = Math.floor(rand() * allSlots.length);
    unavailable.add(allSlots[idx]);
  }
  return unavailable;
}

function generateReservationCode() {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `RES-${digits}`;
}

function loadReservations() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveReservations(list) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // localStorage unavailable (e.g. private mode) - fail silently
  }
}

const initialForm = {
  fecha: "",
  hora: "",
  comensales: 2,
  nombre: "",
  telefono: "",
  comentario: "",
};

export default function Reservas() {
  const days = useMemo(() => buildNext14Days(), []);
  const [form, setForm] = useState({ ...initialForm, fecha: days[0] });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setReservations(loadReservations());
    setHydrated(true);
  }, []);

  const unavailableSlots = useMemo(
    () => getUnavailableSlots(form.fecha || days[0]),
    [form.fecha, days]
  );

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleDateChange = (iso) => {
    setForm((prev) => ({ ...prev, fecha: iso, hora: "" }));
    setErrors((prev) => ({ ...prev, fecha: undefined, hora: undefined }));
  };

  const handleGuestsChange = (delta) => {
    setForm((prev) => {
      const next = Math.min(10, Math.max(1, prev.comensales + delta));
      return { ...prev, comensales: next };
    });
  };

  const validate = () => {
    const next = {};
    if (!form.fecha) next.fecha = "Elegí una fecha.";
    if (!form.hora) next.hora = "Elegí un horario disponible.";
    if (!form.nombre.trim()) next.nombre = "Ingresá tu nombre.";
    if (!form.telefono.trim()) {
      next.telefono = "Ingresá un teléfono de contacto.";
    } else if (!/^[0-9+\s()-]{6,20}$/.test(form.telefono.trim())) {
      next.telefono = "Ingresá un teléfono válido.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const code = generateReservationCode();
    const reservation = {
      id: code,
      fecha: form.fecha,
      hora: form.hora,
      comensales: form.comensales,
      nombre: form.nombre.trim(),
      telefono: form.telefono.trim(),
      comentario: form.comentario.trim(),
      creadoEn: new Date().toISOString(),
    };

    const updated = [reservation, ...reservations];
    setReservations(updated);
    saveReservations(updated);
    setConfirmation(reservation);
    setForm({ ...initialForm, fecha: days[0] });
    setErrors({});
  };

  const handleCancel = (id) => {
    const updated = reservations.filter((r) => r.id !== id);
    setReservations(updated);
    saveReservations(updated);
  };

  const handleNewReservation = () => setConfirmation(null);

  return (
    <section
      id="reservas"
      className="relative bg-neutral-950 py-24 sm:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-red-950/40 to-neutral-950" />
      <div className="absolute inset-0 bg-noise opacity-20" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400">
            <CalendarDays className="h-3.5 w-3.5" />
            Reserva online
          </span>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold text-amber-50">
            Reserva tu mesa
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-amber-100/70">
            Elegí el día, el horario y la cantidad de comensales. Te
            confirmamos al instante con un código de reserva.
          </p>
        </div>

        <div className="mt-14">
          {confirmation ? (
            <ConfirmationCard
              reservation={confirmation}
              onNewReservation={handleNewReservation}
            />
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-amber-800/30 bg-neutral-900/60 backdrop-blur p-6 sm:p-10 shadow-2xl shadow-black/40"
            >
              {/* Fecha */}
              <fieldset>
                <legend className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-amber-400">
                  <CalendarDays className="h-4 w-4" />
                  Elegí la fecha
                </legend>
                <div className="mt-4 flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
                  {days.map((iso) => {
                    const selected = iso === form.fecha;
                    return (
                      <button
                        key={iso}
                        type="button"
                        onClick={() => handleDateChange(iso)}
                        className={`flex shrink-0 flex-col items-center rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-150 ${
                          selected
                            ? "border-amber-500 bg-amber-500 text-neutral-950 shadow-lg shadow-amber-900/30"
                            : "border-amber-800/40 bg-neutral-950/40 text-amber-100/80 hover:border-amber-600/60 hover:text-amber-300"
                        }`}
                      >
                        {formatDateLabel(iso)}
                      </button>
                    );
                  })}
                </div>
                {errors.fecha && <FieldError message={errors.fecha} />}
              </fieldset>

              {/* Hora */}
              <fieldset className="mt-8">
                <legend className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-amber-400">
                  <Clock className="h-4 w-4" />
                  Elegí el horario
                </legend>

                <TimeSlotGroup
                  title="Almuerzo (12:00 - 15:00)"
                  slots={LUNCH_SLOTS}
                  unavailable={unavailableSlots}
                  selected={form.hora}
                  onSelect={(hora) => updateField("hora", hora)}
                />
                <TimeSlotGroup
                  title="Cena (20:00 - 23:30)"
                  slots={DINNER_SLOTS}
                  unavailable={unavailableSlots}
                  selected={form.hora}
                  onSelect={(hora) => updateField("hora", hora)}
                />
                {errors.hora && <FieldError message={errors.hora} />}
              </fieldset>

              {/* Comensales */}
              <fieldset className="mt-8">
                <legend className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-amber-400">
                  <Users className="h-4 w-4" />
                  Cantidad de comensales
                </legend>
                <div className="mt-4 flex items-center gap-5">
                  <button
                    type="button"
                    onClick={() => handleGuestsChange(-1)}
                    disabled={form.comensales <= 1}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-amber-700/50 text-amber-200 transition-colors hover:bg-amber-500 hover:text-neutral-950 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-amber-200"
                    aria-label="Restar comensal"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-16 text-center font-serif text-3xl font-semibold text-amber-50">
                    {form.comensales}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleGuestsChange(1)}
                    disabled={form.comensales >= 10}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-amber-700/50 text-amber-200 transition-colors hover:bg-amber-500 hover:text-neutral-950 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-amber-200"
                    aria-label="Sumar comensal"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <span className="text-sm text-amber-100/60">
                    {form.comensales === 1 ? "persona" : "personas"} (max. 10)
                  </span>
                </div>
              </fieldset>

              {/* Datos de contacto */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nombre"
                    className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-amber-400"
                  >
                    <User className="h-4 w-4" />
                    Nombre y apellido
                  </label>
                  <input
                    id="nombre"
                    type="text"
                    value={form.nombre}
                    onChange={(e) => updateField("nombre", e.target.value)}
                    placeholder="Ej: María González"
                    className="mt-3 w-full rounded-xl border border-amber-800/40 bg-neutral-950/50 px-4 py-3 text-amber-50 placeholder:text-amber-100/30 outline-none transition-colors focus:border-amber-500"
                  />
                  {errors.nombre && <FieldError message={errors.nombre} />}
                </div>

                <div>
                  <label
                    htmlFor="telefono"
                    className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-amber-400"
                  >
                    <Phone className="h-4 w-4" />
                    Teléfono
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    value={form.telefono}
                    onChange={(e) => updateField("telefono", e.target.value)}
                    placeholder="Ej: 261 555 1234"
                    className="mt-3 w-full rounded-xl border border-amber-800/40 bg-neutral-950/50 px-4 py-3 text-amber-50 placeholder:text-amber-100/30 outline-none transition-colors focus:border-amber-500"
                  />
                  {errors.telefono && <FieldError message={errors.telefono} />}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="comentario"
                  className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-amber-400"
                >
                  <MessageSquare className="h-4 w-4" />
                  Comentario opcional
                </label>
                <textarea
                  id="comentario"
                  rows={3}
                  value={form.comentario}
                  onChange={(e) => updateField("comentario", e.target.value)}
                  placeholder="Ej: cumpleaños, alergias, silla para bebé..."
                  className="mt-3 w-full resize-none rounded-xl border border-amber-800/40 bg-neutral-950/50 px-4 py-3 text-amber-50 placeholder:text-amber-100/30 outline-none transition-colors focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-800 hover:bg-red-700 px-8 py-4 text-base font-semibold text-amber-50 shadow-lg shadow-red-950/50 transition-all duration-200 hover:-translate-y-0.5 sm:w-auto"
              >
                <CheckCircle2 className="h-5 w-5" />
                Confirmar reserva
              </button>
            </form>
          )}
        </div>

        {/* Mis reservas */}
        {hydrated && reservations.length > 0 && (
          <div className="mt-16">
            <h3 className="font-serif text-2xl font-semibold text-amber-50">
              Mis reservas
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {reservations.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-col justify-between rounded-2xl border border-amber-800/30 bg-neutral-900/60 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold text-amber-400">
                        {r.id}
                      </span>
                      <span className="text-xs text-amber-100/50">
                        {formatDateLabel(r.fecha)} - {r.hora}
                      </span>
                    </div>
                    <p className="mt-2 font-serif text-lg text-amber-50">
                      {r.nombre}
                    </p>
                    <p className="text-sm text-amber-100/60">
                      {r.comensales}{" "}
                      {r.comensales === 1 ? "comensal" : "comensales"} - Tel:{" "}
                      {r.telefono}
                    </p>
                    {r.comentario && (
                      <p className="mt-1 text-sm italic text-amber-100/50">
                        "{r.comentario}"
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCancel(r.id)}
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-red-800/50 px-4 py-2 text-sm font-semibold text-red-400 transition-colors hover:bg-red-800/20"
                  >
                    <Trash2 className="h-4 w-4" />
                    Cancelar reserva
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function TimeSlotGroup({ title, slots, unavailable, selected, onSelect }) {
  return (
    <div className="mt-4">
      <p className="text-xs font-medium uppercase tracking-wide text-amber-100/50">
        {title}
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-7">
        {slots.map((slot) => {
          const isUnavailable = unavailable.has(slot);
          const isSelected = selected === slot;
          return (
            <button
              key={slot}
              type="button"
              disabled={isUnavailable}
              onClick={() => onSelect(slot)}
              title={isUnavailable ? "Sin disponibilidad" : undefined}
              className={`relative flex items-center justify-center gap-1 rounded-lg border px-2 py-2.5 text-sm font-medium transition-all duration-150 ${
                isUnavailable
                  ? "cursor-not-allowed border-neutral-800 bg-neutral-900/40 text-neutral-600 line-through"
                  : isSelected
                  ? "border-amber-500 bg-amber-500 text-neutral-950 shadow-md shadow-amber-900/30"
                  : "border-amber-800/40 bg-neutral-950/40 text-amber-100/80 hover:border-amber-600/60 hover:text-amber-300"
              }`}
            >
              {isUnavailable && <Ban className="h-3 w-3" />}
              {slot}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FieldError({ message }) {
  return <p className="mt-2 text-sm text-red-400">{message}</p>;
}

function ConfirmationCard({ reservation, onNewReservation }) {
  return (
    <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-900/30 via-neutral-900 to-neutral-950 p-8 sm:p-12 text-center shadow-2xl shadow-black/40">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/15">
        <PartyPopper className="h-8 w-8 text-amber-400" />
      </div>
      <h3 className="mt-6 font-serif text-3xl font-semibold text-amber-50">
        Reserva confirmada
      </h3>
      <p className="mt-2 text-amber-100/70">
        Te esperamos, {reservation.nombre}. Guardá tu código de reserva:
      </p>
      <div className="mx-auto mt-6 inline-flex items-center gap-3 rounded-2xl border border-amber-500/40 bg-neutral-950/60 px-8 py-4">
        <span className="font-mono text-2xl font-bold tracking-widest text-amber-400">
          {reservation.id}
        </span>
      </div>

      <dl className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-4 text-left">
        <div className="rounded-xl bg-white/5 p-4">
          <dt className="text-xs uppercase tracking-wide text-amber-100/50">
            Fecha
          </dt>
          <dd className="mt-1 font-semibold text-amber-50">
            {formatDateLabel(reservation.fecha)}
          </dd>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <dt className="text-xs uppercase tracking-wide text-amber-100/50">
            Horario
          </dt>
          <dd className="mt-1 font-semibold text-amber-50">
            {reservation.hora} hs
          </dd>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <dt className="text-xs uppercase tracking-wide text-amber-100/50">
            Comensales
          </dt>
          <dd className="mt-1 font-semibold text-amber-50">
            {reservation.comensales}
          </dd>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <dt className="text-xs uppercase tracking-wide text-amber-100/50">
            Teléfono
          </dt>
          <dd className="mt-1 font-semibold text-amber-50">
            {reservation.telefono}
          </dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={onNewReservation}
        className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-red-800 hover:bg-red-700 px-8 py-4 text-base font-semibold text-amber-50 shadow-lg shadow-red-950/50 transition-all duration-200 hover:-translate-y-0.5"
      >
        Hacer otra reserva
      </button>
    </div>
  );
}
