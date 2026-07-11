"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Scissors,
  Sparkles,
  Gem,
  User,
  Phone,
  Trash2,
  PartyPopper,
  MessageCircle,
} from "lucide-react";
import {
  SERVICE_CATEGORIES,
  STYLISTS,
  ANYONE_STYLIST,
  formatARS,
} from "./data";
import {
  getAvailableDates,
  formatDateLabel,
  getAvailabilityForStylist,
} from "./bookingUtils";

const CATEGORY_ICONS = {
  cabello: Scissors,
  unas: Gem,
  estetica: Sparkles,
};

const STORAGE_KEY = "bellavita_turnos";
const STYLIST_OPTIONS = [ANYONE_STYLIST, ...STYLISTS];
const ALL_STYLIST_IDS = STYLISTS.map((s) => s.id);
const STEPS = ["Servicio", "Estilista", "Fecha", "Horario", "Tus datos", "Confirmación"];

function loadTurnos() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTurnos(turnos) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(turnos));
}

export default function Reservar() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState(null);
  const [stylistId, setStylistId] = useState(null);
  const [dateKey, setDateKey] = useState(null);
  const [time, setTime] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState("");
  const [confirmedTurno, setConfirmedTurno] = useState(null);
  const [turnos, setTurnos] = useState([]);

  const dates = useMemo(() => getAvailableDates(14), []);

  useEffect(() => {
    setTurnos(loadTurnos());
  }, []);

  const selectedStylist = STYLIST_OPTIONS.find((s) => s.id === stylistId) || null;
  const selectedDate = dates.find((d) => d.key === dateKey) || null;

  const availability = useMemo(() => {
    if (!stylistId || !dateKey) return {};
    return getAvailabilityForStylist(stylistId, dateKey, ALL_STYLIST_IDS);
  }, [stylistId, dateKey]);

  function goTo(n) {
    setStep(n);
  }

  function resetFlow() {
    setStep(0);
    setService(null);
    setStylistId(null);
    setDateKey(null);
    setTime(null);
    setName("");
    setPhone("");
    setFormError("");
    setConfirmedTurno(null);
  }

  function handleSelectService(cat, s) {
    setService({ ...s, category: cat.id, categoryLabel: cat.label });
    setStep(1);
  }

  function handleSelectStylist(id) {
    setStylistId(id);
    // Changing stylist invalidates a previously chosen time since
    // availability differs per stylist.
    setTime(null);
    setStep(2);
  }

  function handleSelectDate(key) {
    setDateKey(key);
    setTime(null);
    setStep(3);
  }

  function handleSelectTime(t) {
    setTime(t);
    setStep(4);
  }

  function handleSubmitDetails(e) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setFormError("Completá tu nombre y teléfono para continuar.");
      return;
    }
    setFormError("");

    const turno = {
      id: `${Date.now()}`,
      serviceName: service.name,
      categoryLabel: service.categoryLabel,
      price: service.price,
      stylistName: selectedStylist.name,
      dateLabel: formatDateLabel(selectedDate),
      dateKey,
      time,
      name: name.trim(),
      phone: phone.trim(),
      createdAt: new Date().toISOString(),
    };

    const updated = [turno, ...turnos];
    setTurnos(updated);
    saveTurnos(updated);
    setConfirmedTurno(turno);
    setStep(5);
  }

  function handleCancelTurno(id) {
    const updated = turnos.filter((t) => t.id !== id);
    setTurnos(updated);
    saveTurnos(updated);
  }

  const whatsappConfirmHref = confirmedTurno
    ? `https://wa.me/5491134401599?text=${encodeURIComponent(
        `Hola! Quiero confirmar mi turno de ${confirmedTurno.serviceName} con ${confirmedTurno.stylistName} el ${confirmedTurno.dateLabel} a las ${confirmedTurno.time}hs. Mi nombre es ${confirmedTurno.name}.`
      )}`
    : "#";

  return (
    <section id="reservar" className="py-24 md:py-32 bg-neutral-50">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-rose-600 uppercase tracking-widest text-xs font-semibold mb-3">
            Reservá online
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-neutral-900 mb-4">
            Reservar turno
          </h2>
          <div className="gold-divider w-24 mx-auto mb-4" />
          <p className="text-neutral-500">
            Elegí tu servicio, tu estilista favorita y el horario que más te
            convenga. Simple, rápido y sin llamadas.
          </p>
        </div>

        {/* Progress steps */}
        <div className="hidden sm:flex items-center justify-between mb-10 px-2">
          {STEPS.map((label, idx) => (
            <div key={label} className="flex-1 flex items-center">
              <div className="flex flex-col items-center gap-2 flex-shrink-0">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${
                    idx < step
                      ? "bg-rose-600 text-white"
                      : idx === step
                      ? "bg-neutral-900 text-white ring-4 ring-rose-200"
                      : "bg-neutral-200 text-neutral-500"
                  }`}
                >
                  {idx < step ? <CheckCircle2 size={18} /> : idx + 1}
                </div>
                <span
                  className={`text-[11px] uppercase tracking-wide text-center ${
                    idx <= step ? "text-neutral-800 font-medium" : "text-neutral-400"
                  }`}
                >
                  {label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-px mx-2 transition-colors duration-300 ${
                    idx < step ? "bg-rose-400" : "bg-neutral-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-neutral-200/60 border border-neutral-100 p-6 sm:p-10 min-h-[420px]">
          {/* Step 0: service selection */}
          {step === 0 && (
            <div className="animate-fade-in">
              <h3 className="font-display text-2xl text-neutral-900 mb-6">
                1. Elegí el servicio
              </h3>
              <div className="space-y-8">
                {SERVICE_CATEGORIES.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.id];
                  return (
                    <div key={cat.id}>
                      <div className="flex items-center gap-2 mb-3 text-rose-600">
                        <Icon size={18} />
                        <h4 className="font-semibold uppercase text-xs tracking-widest">
                          {cat.label}
                        </h4>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {cat.services.map((s) => (
                          <button
                            key={s.id}
                            onClick={() => handleSelectService(cat, s)}
                            className="flex items-center justify-between text-left border border-neutral-200 hover:border-rose-400 hover:bg-rose-50/50 rounded-xl px-4 py-3.5 transition-all duration-200 group"
                          >
                            <span className="text-neutral-800 group-hover:text-rose-700 font-medium">
                              {s.name}
                            </span>
                            <span className="text-rose-600 font-semibold whitespace-nowrap ml-3">
                              {formatARS(s.price)}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 1: stylist selection */}
          {step === 1 && service && (
            <div className="animate-fade-in">
              <StepHeader onBack={() => goTo(0)} title="2. Elegí tu estilista" />
              <SelectedSummary service={service} />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {STYLIST_OPTIONS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleSelectStylist(s.id)}
                    className="flex items-center gap-4 border border-neutral-200 hover:border-rose-400 hover:bg-rose-50/50 rounded-xl px-4 py-4 transition-all duration-200 text-left"
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0 ${
                        s.id === "cualquiera"
                          ? "bg-gradient-to-br from-neutral-400 to-neutral-600"
                          : `bg-gradient-to-br ${s.gradient}`
                      }`}
                    >
                      {s.initials}
                    </div>
                    <div>
                      <p className="font-medium text-neutral-800">{s.name}</p>
                      <p className="text-xs text-neutral-500">{s.specialty}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: date selection */}
          {step === 2 && service && selectedStylist && (
            <div className="animate-fade-in">
              <StepHeader onBack={() => goTo(1)} title="3. Elegí la fecha" />
              <SelectedSummary service={service} stylist={selectedStylist} />
              <p className="text-xs text-neutral-400 mb-3 mt-6 flex items-center gap-1.5">
                <Calendar size={14} /> Cerrado los domingos
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                {dates.map((d) => (
                  <button
                    key={d.key}
                    onClick={() => handleSelectDate(d.key)}
                    className="flex flex-col items-center justify-center border border-neutral-200 hover:border-rose-400 hover:bg-rose-50/50 rounded-xl py-3 transition-all duration-200"
                  >
                    <span className="text-[10px] uppercase text-neutral-400">
                      {d.dayName.slice(0, 3)}
                    </span>
                    <span className="font-display text-xl text-neutral-800">
                      {d.dayNumber}
                    </span>
                    <span className="text-[10px] text-neutral-400">{d.monthName.slice(0, 3)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: time slot selection (per-stylist availability) */}
          {step === 3 && service && selectedStylist && selectedDate && (
            <div className="animate-fade-in">
              <StepHeader onBack={() => goTo(2)} title="4. Elegí el horario" />
              <SelectedSummary
                service={service}
                stylist={selectedStylist}
                date={selectedDate}
              />
              <p className="text-xs text-neutral-400 mb-3 mt-6 flex items-center gap-1.5">
                <Clock size={14} /> Disponibilidad de {selectedStylist.name} para el{" "}
                {formatDateLabel(selectedDate)}
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                {Object.entries(availability).map(([t, isFree]) => (
                  <button
                    key={t}
                    disabled={!isFree}
                    onClick={() => handleSelectTime(t)}
                    className={`rounded-xl py-3 text-sm font-medium transition-all duration-200 ${
                      isFree
                        ? "border border-neutral-200 hover:border-rose-500 hover:bg-rose-600 hover:text-white text-neutral-700"
                        : "bg-neutral-100 text-neutral-300 cursor-not-allowed line-through"
                    }`}
                    title={isFree ? "Disponible" : "Ocupado"}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-5 text-xs text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded border border-neutral-300 inline-block" />
                  Disponible
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-neutral-100 inline-block" />
                  Ocupado
                </span>
              </div>
            </div>
          )}

          {/* Step 4: contact details form */}
          {step === 4 && service && selectedStylist && selectedDate && time && (
            <div className="animate-fade-in">
              <StepHeader onBack={() => goTo(3)} title="5. Tus datos" />
              <SelectedSummary
                service={service}
                stylist={selectedStylist}
                date={selectedDate}
                time={time}
              />
              <form onSubmit={handleSubmitDetails} className="mt-6 space-y-4 max-w-md">
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-1.5 flex items-center gap-1.5">
                    <User size={15} /> Nombre y apellido
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej: María González"
                    className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700 mb-1.5 flex items-center gap-1.5">
                    <Phone size={15} /> Teléfono
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej: 261 555-1234"
                    className="w-full border border-neutral-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                  />
                </div>
                {formError && (
                  <p className="text-sm text-rose-600">{formError}</p>
                )}
                <button
                  type="submit"
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white font-medium py-3 rounded-xl transition-colors duration-200 shadow-lg shadow-rose-600/25"
                >
                  Confirmar turno
                </button>
              </form>
            </div>
          )}

          {/* Step 5: confirmation */}
          {step === 5 && confirmedTurno && (
            <div className="animate-fade-in text-center max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center mx-auto mb-5">
                <PartyPopper className="text-rose-600" size={30} />
              </div>
              <h3 className="font-display text-3xl text-neutral-900 mb-2">
                ¡Turno confirmado!
              </h3>
              <p className="text-neutral-500 mb-8">
                Te esperamos en Bella Vita. Guardamos el detalle en "Mis
                turnos" más abajo.
              </p>

              <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 text-left space-y-3">
                <SummaryRow label="Servicio" value={confirmedTurno.serviceName} />
                <SummaryRow label="Estilista" value={confirmedTurno.stylistName} />
                <SummaryRow label="Fecha" value={confirmedTurno.dateLabel} />
                <SummaryRow label="Horario" value={`${confirmedTurno.time} hs`} />
                <SummaryRow label="Precio" value={formatARS(confirmedTurno.price)} />
                <div className="border-t border-neutral-200 pt-3">
                  <SummaryRow label="Nombre" value={confirmedTurno.name} />
                  <SummaryRow label="Teléfono" value={confirmedTurno.phone} />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <a
                  href={whatsappConfirmHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-xl transition-colors"
                >
                  <MessageCircle size={18} />
                  Avisar por WhatsApp
                </a>
                <button
                  onClick={resetFlow}
                  className="flex-1 border border-neutral-300 hover:border-rose-400 hover:text-rose-600 text-neutral-700 font-medium py-3 rounded-xl transition-colors"
                >
                  Reservar otro turno
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mis turnos list */}
        {turnos.length > 0 && (
          <div className="mt-14">
            <h3 className="font-display text-2xl text-neutral-900 mb-5">
              Mis turnos
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {turnos.map((t) => (
                <div
                  key={t.id}
                  className="bg-white border border-neutral-200 rounded-2xl p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="font-semibold text-neutral-900">{t.serviceName}</p>
                    <p className="text-sm text-neutral-500">
                      con {t.stylistName} · {t.dateLabel} · {t.time} hs
                    </p>
                    <p className="text-sm text-rose-600 font-medium">
                      {formatARS(t.price)}
                    </p>
                    <p className="text-xs text-neutral-400">
                      {t.name} · {t.phone}
                    </p>
                  </div>
                  <button
                    onClick={() => handleCancelTurno(t.id)}
                    className="flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-rose-600 border border-neutral-200 hover:border-rose-300 rounded-full px-3 py-1.5 transition-colors"
                  >
                    <Trash2 size={13} />
                    Cancelar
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

function StepHeader({ onBack, title }) {
  return (
    <div className="flex items-center gap-3 mb-2">
      <button
        onClick={onBack}
        className="text-neutral-400 hover:text-rose-600 transition-colors"
        aria-label="Volver"
      >
        <ChevronLeft size={20} />
      </button>
      <h3 className="font-display text-2xl text-neutral-900">{title}</h3>
    </div>
  );
}

function SelectedSummary({ service, stylist, date, time }) {
  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {service && (
        <Badge>
          {service.categoryLabel}: {service.name} · {formatARS(service.price)}
        </Badge>
      )}
      {stylist && <Badge>{stylist.name}</Badge>}
      {date && <Badge>{formatDateLabel(date)}</Badge>}
      {time && <Badge>{time} hs</Badge>}
    </div>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center bg-rose-50 text-rose-700 text-xs font-medium px-3 py-1.5 rounded-full border border-rose-100">
      {children}
    </span>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-neutral-500">{label}</span>
      <span className="font-medium text-neutral-900">{value}</span>
    </div>
  );
}
