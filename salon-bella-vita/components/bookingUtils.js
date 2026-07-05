// Utility helpers for the booking flow: date generation and
// deterministic-but-varied per-stylist slot availability simulation.

const DAY_NAMES = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];

const MONTH_NAMES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

// Returns the next N calendar days (excluding today only if desired) that are
// NOT Sundays, starting from today, as plain-object descriptors.
export function getAvailableDates(daysAhead = 14) {
  const dates = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let cursor = new Date(today);
  while (dates.length < daysAhead) {
    if (cursor.getDay() !== 0) {
      dates.push({
        key: toDateKey(cursor),
        dayName: DAY_NAMES[cursor.getDay()],
        dayNumber: cursor.getDate(),
        monthName: MONTH_NAMES[cursor.getMonth()],
        isToday: cursor.getTime() === today.getTime(),
      });
    }
    cursor = new Date(cursor);
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

export function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatDateLabel(dateInfo) {
  return `${dateInfo.dayName} ${dateInfo.dayNumber} de ${dateInfo.monthName}`;
}

// Fixed set of salon time slots (mañana y tarde), closed for lunch 13-15.
export const TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
];

// Simple deterministic string hash -> 32-bit int
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

// Seeded pseudo-random number generator (mulberry32) so availability is
// deterministic per (stylist, date) pair but varies across reloads within
// the same session is NOT desired here — we want it stable per day so the
// UI doesn't "flicker" between renders. Seeded by stylist+date string.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Returns a map of { [time]: boolean } where true = available, for a given
 * stylist on a given date. Each stylist has a distinct pseudo-random pattern
 * of occupied slots so switching the selected stylist visibly changes which
 * times are free. "Cualquiera disponible" is treated as available whenever
 * ANY named stylist is free at that time (union of availability).
 */
export function getAvailabilityForStylist(stylistId, dateKey, allStylistIds) {
  if (stylistId === "cualquiera") {
    const availability = {};
    TIME_SLOTS.forEach((time) => {
      const anyFree = allStylistIds.some(
        (id) => getSingleStylistAvailability(id, dateKey)[time]
      );
      availability[time] = anyFree;
    });
    return availability;
  }
  return getSingleStylistAvailability(stylistId, dateKey);
}

function getSingleStylistAvailability(stylistId, dateKey) {
  const seed = hashString(`${stylistId}-${dateKey}`);
  const rand = mulberry32(seed);
  const availability = {};
  TIME_SLOTS.forEach((time) => {
    // Each stylist gets ~35% of slots marked as occupied, distinct pattern.
    availability[time] = rand() > 0.35;
  });
  // Guarantee at least a couple of open slots so the UI never looks fully dead.
  const openCount = Object.values(availability).filter(Boolean).length;
  if (openCount < 3) {
    TIME_SLOTS.slice(0, 3).forEach((time) => (availability[time] = true));
  }
  return availability;
}
