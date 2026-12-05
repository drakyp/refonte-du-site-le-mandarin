import { MIN_LEAD_MINUTES } from '../config/reservation.js';

export const LUNCH_SLOTS = ['12:00', '12:30', '13:00', '13:30', '14:00'];
export const DINNER_SLOTS = ['18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];

export function getParisNow(now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  let year = '1970';
  let month = '01';
  let day = '01';
  let hour = 0;
  let minute = 0;

  for (const part of parts) {
    if (part.type === 'year') year = part.value;
    if (part.type === 'month') month = part.value;
    if (part.type === 'day') day = part.value;
    if (part.type === 'hour') hour = parseInt(part.value, 10) % 24;
    if (part.type === 'minute') minute = parseInt(part.value, 10);
  }

  return {
    dateStr: `${year}-${month}-${day}`,
    minutes: hour * 60 + minute,
  };
}

export function parseDateUTC(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function formatDateUTC(date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(dateStr, days) {
  const dt = parseDateUTC(dateStr);
  if (!dt) return dateStr;
  dt.setUTCDate(dt.getUTCDate() + days);
  return formatDateUTC(dt);
}

export function isMonday(dateStr) {
  const dt = parseDateUTC(dateStr);
  if (!dt) return false;
  return dt.getUTCDay() === 1;
}

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function formatFrenchDate(dateStr) {
  const dt = parseDateUTC(dateStr);
  if (!dt) return dateStr;
  const formatted = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
  return capitalize(formatted);
}

export function formatShortQuickDate(dateStr, todayStr) {
  if (dateStr === todayStr) return "Aujourd'hui";
  if (dateStr === addDays(todayStr, 1)) return 'Demain';
  const dt = parseDateUTC(dateStr);
  if (!dt) return dateStr;
  const formatted = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(dt);
  return capitalize(formatted);
}

export function isSlotClosedBySheet(dateStr, service, closedSlots = []) {
  if (!Array.isArray(closedSlots) || closedSlots.length === 0) return false;
  return closedSlots.some(
    (entry) =>
      entry &&
      entry.date === dateStr &&
      (entry.service === 'journee' || entry.service === service)
  );
}

function slotToMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

export function getAvailableSlots(dateStr, service, closedSlots = [], now = new Date()) {
  const slots = service === 'dejeuner' ? LUNCH_SLOTS : DINNER_SLOTS;
  const { dateStr: todayStr, minutes: nowMinutes } = getParisNow(now);

  const validDate = Boolean(parseDateUTC(dateStr));
  const pastDate = validDate && dateStr < todayStr;
  const monday = validDate && isMonday(dateStr);
  const sheetClosed = validDate && isSlotClosedBySheet(dateStr, service, closedSlots);

  return slots.map((time) => {
    if (!validDate) {
      return { time, disabled: true, reason: 'Date invalide' };
    }
    if (pastDate) {
      return { time, disabled: true, reason: 'Date passée' };
    }
    if (monday) {
      return { time, disabled: true, reason: 'Fermé le lundi' };
    }
    if (sheetClosed) {
      return { time, disabled: true, reason: 'Service complet ou fermé' };
    }
    if (dateStr === todayStr && slotToMinutes(time) < nowMinutes + MIN_LEAD_MINUTES) {
      return { time, disabled: true, reason: 'Délai inférieur à 45 min' };
    }
    return { time, disabled: false, reason: null };
  });
}

export function getDefaultDateAndService(closedSlots = [], now = new Date()) {
  const { dateStr: todayStr } = getParisNow(now);

  for (let offset = 0; offset <= 14; offset += 1) {
    const candidate = addDays(todayStr, offset);
    if (isMonday(candidate)) continue;

    const lunchOpen = getAvailableSlots(candidate, 'dejeuner', closedSlots, now).some(
      (slot) => !slot.disabled
    );
    if (lunchOpen) {
      return { dateStr: candidate, service: 'dejeuner' };
    }

    const dinnerOpen = getAvailableSlots(candidate, 'diner', closedSlots, now).some(
      (slot) => !slot.disabled
    );
    if (dinnerOpen) {
      return { dateStr: candidate, service: 'diner' };
    }
  }

  return {
    dateStr: isMonday(todayStr) ? addDays(todayStr, 1) : todayStr,
    service: 'diner',
  };
}

export function getQuickOpenDates(count = 4, now = new Date()) {
  const start = getDefaultDateAndService([], now).dateStr;
  const result = [];
  let cursor = start;
  let guard = 0;

  while (result.length < count && guard < 30) {
    if (!isMonday(cursor)) {
      result.push(cursor);
    }
    cursor = addDays(cursor, 1);
    guard += 1;
  }

  return result;
}

export function getMaxBookingDate(now = new Date()) {
  return addDays(getParisNow(now).dateStr, 60);
}
