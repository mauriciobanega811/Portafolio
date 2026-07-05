"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  Clock,
  Phone,
  User,
  X,
  CalendarCheck,
  Sparkles,
} from "lucide-react";
import { services, formatARS } from "./servicesData";

const STORAGE_KEY = "spa-armonia-turnos";

const DAY_LABELS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MONTH_LABELS = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function buildNextDays(count) {
  const days = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

function buildTimeSlots() {
  const slots = [];
  for (let h = 9; h <= 19; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    if (h !== 19) slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  return slots;
}

const ALL_SLOTS = buildTimeSlots();

// Deterministic pseudo-random "occupied" slots per day so it doesn't
// reshuffle on every render, but still looks like real availability.
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getOccupiedSlots(dateKey) {
  const seed = hashString(dateKey);
  const count = 2 + (seed % 2); // 2 or 3 occupied slots
  const occupied = new Set();
  let cursor = seed;
  let guard = 0;
  while (occupied.size < count && guard < 50) {
    cursor = (cursor * 9301 + 49297) % 233280;
    const idx = cursor % ALL_SLOTS.length;
    occupied.add(ALL_SLOTS[idx]);
    guard++;
  }
  return occupied;
}

function formatDateReadable(date) {
  const dayLabel = DAY_LABELS[date.getDay()];
  const monthLabel = MONTH_LABELS[date.getMonth()];
  return `${dayLabel} ${date.getDate()} de ${monthLabel}`;
}

export default function Booking() {
  const days = useMemo(() => buildNextDays(14), []);

  const [serviceId, setServiceId] = useState("");
  const [selectedDateKey, setSelectedDateKey] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [errors, setErrors] = useState({});
  const [loaded, setLoaded] = useState(false);

  // Load bookings from localStorage on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setBookings(parsed);
      }
    } catch (e) {
      // ignore corrupt storage
    } finally {
      setLoaded(true);
    }
  }, []);

  // Persist bookings whenever they change (after initial load)
  useEffect(() => {
    if (!loaded) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }, [bookings, loaded]);

  const selectedService = services.find((s) => s.id === serviceId) || null;
  const selectedDate = selectedDateKey
    ? days.find((d) => toDateKey(d) === selectedDateKey)
    : null;

  const occupiedForSelectedDate = selectedDateKey
    ? getOccupiedSlots(selectedDateKey)
    : new Set();

  function handleSelectDate(date) {
    if (date.getDay() === 0) return; // Sunday closed
    const key = toDateKey(date);
    setSelectedDateKey(key);
    setSelectedSlot(null);
    setConfirmation(null);
  }

  function handleSelectSlot(slot) {
    if (occupiedForSelectedDate.has(slot)) return;
    setSelectedSlot(slot);
  }

  function validate() {
    const newErrors = {};
    if (!serviceId) newErrors.serviceId = "Elegí un servicio.";
    if (!selectedDateKey) newErrors.date = "Elegí una fecha.";
    if (!selectedSlot) newErrors.slot = "Elegí un horario.";
    if (!nombre.trim()) newErrors.nombre = "Ingresá tu nombre.";
    if (!telefono.trim()) newErrors.telefono = "Ingresá tu teléfono.";
    else if (!/^[0-9+\s()-]{6,}$/.test(telefono.trim()))
      newErrors.telefono = "Ingresá un teléfono válido.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleConfirm(e) {
    e.preventDefault();
    if (!validate()) return;

    const newBooking = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      price: selectedService.price,
      duration: selectedService.duration,
      dateKey: selectedDateKey,
      dateLabel: formatDateReadable(selectedDate),
      slot: selectedSlot,
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) =>
      [...prev, newBooking].sort((a, b) => {
        if (a.dateKey !== b.dateKey) return a.dateKey.localeCompare(b.dateKey);
        return a.slot.localeCompare(b.slot);
      })
    );

    setConfirmation(newBooking);

    // Reset form fields but keep confirmation visible
    setServiceId("");
    setSelectedDateKey(null);
    setSelectedSlot(null);
    setNombre("");
    setTelefono("");
    setErrors({});
  }

  function handleCancelBooking(id) {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  }

  function startNewBooking() {
    setConfirmation(null);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcomingBookings = bookings.filter((b) => {
    const bd = new Date(b.dateKey + "T00:00:00");
    return bd >= today;
  });

  return (
    <section id="reservar" className="relative py-24 sm:py-32 bg-emerald-50/60">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-0 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl" />
      </div>

      <div className="container-spa relative">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-eyebrow">Tu momento de calma</span>
          <h2 className="section-title">Reservá tu turno</h2>
          <p className="mt-5 text-emerald-900/65 leading-relaxed">
            Elegí tu tratamiento, la fecha y el horario que más te acomoden.
            En segundos vas a tener tu turno confirmado.
          </p>
        </div>

        <div className="mx-auto max-w-4xl card-soft p-6 sm:p-10">
          {confirmation ? (
            <ConfirmationCard booking={confirmation} onNewBooking={startNewBooking} />
          ) : (
            <form onSubmit={handleConfirm} className="space-y-10">
              {/* Step 1: Service */}
              <div>
                <StepLabel number="1" text="Elegí tu servicio" icon={Sparkles} />
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className={`w-full rounded-2xl border bg-white px-5 py-3.5 text-emerald-900 outline-none transition-colors focus:border-emerald-600 ${
                    errors.serviceId ? "border-red-300" : "border-emerald-900/15"
                  }`}
                >
                  <option value="">Seleccioná un tratamiento...</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} · {s.duration} · {formatARS(s.price)}
                    </option>
                  ))}
                </select>
                {errors.serviceId && (
                  <p className="mt-2 text-sm text-red-500">{errors.serviceId}</p>
                )}
              </div>

              {/* Step 2: Date */}
              <div>
                <StepLabel number="2" text="Elegí una fecha" icon={CalendarDays} />
                <DatePicker
                  days={days}
                  selectedDateKey={selectedDateKey}
                  onSelect={handleSelectDate}
                />
                {errors.date && (
                  <p className="mt-2 text-sm text-red-500">{errors.date}</p>
                )}
              </div>

              {/* Step 3: Time slot */}
              {selectedDateKey && (
                <div className="fade-in-up">
                  <StepLabel number="3" text="Elegí un horario" icon={Clock} />
                  <p className="text-xs text-emerald-900/50 mb-4 -mt-2">
                    Disponibilidad para el {formatDateReadable(selectedDate)}
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                    {ALL_SLOTS.map((slot) => {
                      const isOccupied = occupiedForSelectedDate.has(slot);
                      const isSelected = selectedSlot === slot;
                      return (
                        <button
                          type="button"
                          key={slot}
                          disabled={isOccupied}
                          onClick={() => handleSelectSlot(slot)}
                          className={`relative rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                            isOccupied
                              ? "cursor-not-allowed bg-stone-100 text-emerald-900/30 line-through"
                              : isSelected
                              ? "bg-emerald-700 text-white shadow-md scale-105"
                              : "bg-white border border-emerald-900/10 text-emerald-800 hover:border-emerald-600 hover:-translate-y-0.5"
                          }`}
                          title={isOccupied ? "Ocupado" : slot}
                        >
                          {slot}
                          {isOccupied && (
                            <span className="block text-[9px] tracking-wide">
                              Ocupado
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {errors.slot && (
                    <p className="mt-2 text-sm text-red-500">{errors.slot}</p>
                  )}
                </div>
              )}

              {/* Step 4: Contact form */}
              {selectedSlot && (
                <div className="fade-in-up">
                  <StepLabel number="4" text="Tus datos" icon={User} />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <div className="relative">
                        <User
                          size={17}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-900/40"
                        />
                        <input
                          type="text"
                          value={nombre}
                          onChange={(e) => setNombre(e.target.value)}
                          placeholder="Nombre y apellido"
                          className={`w-full rounded-2xl border bg-white pl-11 pr-5 py-3.5 text-emerald-900 outline-none transition-colors focus:border-emerald-600 ${
                            errors.nombre ? "border-red-300" : "border-emerald-900/15"
                          }`}
                        />
                      </div>
                      {errors.nombre && (
                        <p className="mt-2 text-sm text-red-500">{errors.nombre}</p>
                      )}
                    </div>
                    <div>
                      <div className="relative">
                        <Phone
                          size={17}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-900/40"
                        />
                        <input
                          type="tel"
                          value={telefono}
                          onChange={(e) => setTelefono(e.target.value)}
                          placeholder="Teléfono / WhatsApp"
                          className={`w-full rounded-2xl border bg-white pl-11 pr-5 py-3.5 text-emerald-900 outline-none transition-colors focus:border-emerald-600 ${
                            errors.telefono ? "border-red-300" : "border-emerald-900/15"
                          }`}
                        />
                      </div>
                      {errors.telefono && (
                        <p className="mt-2 text-sm text-red-500">{errors.telefono}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Summary + submit */}
              {selectedService && selectedDateKey && selectedSlot && (
                <div className="fade-in-up rounded-2xl bg-emerald-700/5 border border-emerald-700/10 p-5 sm:p-6">
                  <p className="text-sm text-emerald-900/60 mb-1">Resumen de tu turno</p>
                  <p className="font-serif text-lg text-emerald-900">
                    {selectedService.name}
                  </p>
                  <p className="text-sm text-emerald-900/70 mt-1">
                    {formatDateReadable(selectedDate)} a las {selectedSlot} ·{" "}
                    {formatARS(selectedService.price)}
                  </p>
                </div>
              )}

              <button type="submit" className="btn-primary w-full sm:w-auto">
                <CalendarCheck size={18} />
                Confirmar turno
              </button>
            </form>
          )}
        </div>

        {/* Mis turnos */}
        <div className="mx-auto max-w-4xl mt-14">
          <h3 className="font-serif text-2xl text-emerald-900 mb-6 text-center sm:text-left">
            Mis turnos
          </h3>
          {upcomingBookings.length === 0 ? (
            <p className="text-center sm:text-left text-emerald-900/50 text-sm">
              Todavía no tenés turnos reservados. ¡Reservá el tuyo arriba!
            </p>
          ) : (
            <ul className="space-y-4">
              {upcomingBookings.map((b) => (
                <li
                  key={b.id}
                  className="card-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6"
                >
                  <div>
                    <p className="font-serif text-lg text-emerald-900">
                      {b.serviceName}
                    </p>
                    <p className="text-sm text-emerald-900/60 mt-1">
                      {formatDateReadable(new Date(b.dateKey + "T00:00:00"))} · {b.slot} ·{" "}
                      {formatARS(b.price)}
                    </p>
                    <p className="text-xs text-emerald-900/45 mt-1">
                      A nombre de {b.nombre}
                    </p>
                  </div>
                  <button
                    onClick={() => handleCancelBooking(b.id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-red-200 text-red-500 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-red-50 self-start sm:self-center"
                  >
                    <X size={15} />
                    Cancelar turno
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function StepLabel({ number, text, icon: Icon }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white text-sm font-medium">
        {number}
      </span>
      <span className="flex items-center gap-2 font-serif text-lg text-emerald-900">
        <Icon size={18} className="text-gold-500" />
        {text}
      </span>
    </div>
  );
}

function DatePicker({ days, selectedDateKey, onSelect }) {
  return (
    <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-1 px-1 scroll-smooth">
      {days.map((date) => {
        const isSunday = date.getDay() === 0;
        const key = toDateKey(date);
        const isSelected = selectedDateKey === key;
        return (
          <button
            type="button"
            key={key}
            disabled={isSunday}
            onClick={() => onSelect(date)}
            className={`flex shrink-0 flex-col items-center justify-center rounded-2xl px-4 py-3 min-w-[64px] transition-all duration-200 ${
              isSunday
                ? "cursor-not-allowed bg-stone-100 text-emerald-900/25"
                : isSelected
                ? "bg-emerald-700 text-white shadow-md scale-105"
                : "bg-white border border-emerald-900/10 text-emerald-800 hover:border-emerald-600 hover:-translate-y-0.5"
            }`}
          >
            <span className="text-[11px] uppercase tracking-wide opacity-75">
              {DAY_LABELS[date.getDay()]}
            </span>
            <span className="font-serif text-xl mt-0.5">{date.getDate()}</span>
            {isSunday && <span className="text-[9px] mt-0.5">Cerrado</span>}
          </button>
        );
      })}
    </div>
  );
}

function ConfirmationCard({ booking, onNewBooking }) {
  return (
    <div className="fade-in-up text-center py-6">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-700 text-white mb-6">
        <Check size={30} />
      </div>
      <h3 className="font-serif text-2xl sm:text-3xl text-emerald-900">
        ¡Tu turno fue confirmado!
      </h3>
      <p className="text-emerald-900/60 mt-2 max-w-md mx-auto">
        Te esperamos en Spa Armonía. Guardamos tu turno en "Mis turnos" más abajo.
      </p>

      <div className="mt-8 mx-auto max-w-sm rounded-2xl bg-emerald-700/5 border border-emerald-700/10 p-6 text-left">
        <div className="flex justify-between py-2 border-b border-emerald-900/10">
          <span className="text-sm text-emerald-900/55">Servicio</span>
          <span className="text-sm font-medium text-emerald-900">
            {booking.serviceName}
          </span>
        </div>
        <div className="flex justify-between py-2 border-b border-emerald-900/10">
          <span className="text-sm text-emerald-900/55">Fecha</span>
          <span className="text-sm font-medium text-emerald-900">
            {booking.dateLabel}
          </span>
        </div>
        <div className="flex justify-between py-2 border-b border-emerald-900/10">
          <span className="text-sm text-emerald-900/55">Horario</span>
          <span className="text-sm font-medium text-emerald-900">{booking.slot}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-sm text-emerald-900/55">Precio</span>
          <span className="text-sm font-medium text-gold-500">
            {formatARS(booking.price)}
          </span>
        </div>
      </div>

      <button onClick={onNewBooking} className="btn-secondary mt-8">
        <ChevronLeft size={16} />
        Reservar otro turno
      </button>
    </div>
  );
}
