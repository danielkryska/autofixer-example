import type { IsoDate } from './models';

const WEEKDAYS = [
  'niedziela',
  'poniedziałek',
  'wtorek',
  'środa',
  'czwartek',
  'piątek',
  'sobota',
] as const;

const MONTHS_GENITIVE = [
  'stycznia',
  'lutego',
  'marca',
  'kwietnia',
  'maja',
  'czerwca',
  'lipca',
  'sierpnia',
  'września',
  'października',
  'listopada',
  'grudnia',
] as const;

const MONTHS_NOMINATIVE = [
  'styczeń',
  'luty',
  'marzec',
  'kwiecień',
  'maj',
  'czerwiec',
  'lipiec',
  'sierpień',
  'wrzesień',
  'październik',
  'listopad',
  'grudzień',
] as const;

const MONTHS_SHORT = [
  'sty',
  'lut',
  'mar',
  'kwi',
  'maj',
  'cze',
  'lip',
  'sie',
  'wrz',
  'paź',
  'lis',
  'gru',
] as const;

interface IsoParts {
  year: number;
  month: number; // 1–12
  day: number;
}

function parseIso(iso: IsoDate): IsoParts {
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) {
    throw new Error(`Invalid ISO date: ${iso}`);
  }
  return { year, month, day };
}

function utcMillis({ year, month, day }: IsoParts): number {
  return Date.UTC(year, month - 1, day);
}

/** Local calendar date as YYYY-MM-DD, zero-padded. */
export function todayIso(now: Date = new Date()): IsoDate {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Whole days since the epoch. Never subtract timestamps — DST would break it. */
export function utcDayNumber(iso: IsoDate): number {
  return utcMillis(parseIso(iso)) / 86_400_000;
}

export function calendarDaysBetween(from: IsoDate, to: IsoDate): number {
  return utcDayNumber(to) - utcDayNumber(from);
}

export function addDays(iso: IsoDate, days: number): IsoDate {
  const parts = parseIso(iso);
  const date = new Date(utcMillis(parts) + days * 86_400_000);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatLongDate(iso: IsoDate): string {
  const parts = parseIso(iso);
  const weekday = WEEKDAYS[new Date(utcMillis(parts)).getUTCDay()];
  return `${weekday}, ${parts.day} ${MONTHS_GENITIVE[parts.month - 1]}`;
}

export function formatMonthNominative(iso: IsoDate): string {
  return MONTHS_NOMINATIVE[parseIso(iso).month - 1];
}

export function formatMonthGenitive(iso: IsoDate): string {
  return MONTHS_GENITIVE[parseIso(iso).month - 1];
}

export function formatShortMonth(iso: IsoDate): string {
  return MONTHS_SHORT[parseIso(iso).month - 1];
}

/** Group the thousands with a space: 118400 → "118 400". */
export function formatKm(km: number): string {
  return Math.round(km)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/** 412 → "412 zł", with a non-breaking space before the currency. */
export function formatPln(amount: number): string {
  return `${Math.round(amount)} zł`;
}

/** Polish day plural: 1 dzień, 2–4 dni, 5+ dni. */
export function formatDays(days: number): string {
  const n = Math.abs(days);
  return n === 1 ? 'dzień' : 'dni';
}

export function capitalize(value: string): string {
  return value.length === 0 ? value : value[0].toUpperCase() + value.slice(1);
}
