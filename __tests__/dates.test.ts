import {
  addDays,
  calendarDaysBetween,
  formatDays,
  formatKm,
  formatLongDate,
  formatPln,
  todayIso,
} from '../src/domain/dates';

describe('dates', () => {
  it('counts calendar days across a month end', () => {
    expect(calendarDaysBetween('2026-11-30', '2026-12-01')).toBe(1);
    expect(calendarDaysBetween('2026-12-01', '2026-11-30')).toBe(-1);
  });

  it('counts a DST week without losing a day', () => {
    // Europe switches to summer time on 2026-03-29.
    expect(calendarDaysBetween('2026-03-28', '2026-03-30')).toBe(2);
    expect(calendarDaysBetween('2026-03-28', '2026-04-04')).toBe(7);
  });

  it('adds days across a year boundary', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-28', 2)).toBe('2026-03-30');
    expect(addDays('2026-01-01', -1)).toBe('2025-12-31');
  });

  it('formats a long Polish date', () => {
    expect(formatLongDate('2026-12-12')).toBe('sobota, 12 grudnia');
    expect(formatLongDate('2027-01-22')).toBe('piątek, 22 stycznia');
  });

  it('formats the local today as ISO', () => {
    expect(todayIso(new Date(2026, 11, 5, 23, 30))).toBe('2026-12-05');
  });

  it('formats kilometres and amounts with Polish spacing', () => {
    expect(formatKm(118400)).toBe('118 400');
    expect(formatKm(500)).toBe('500');
    expect(formatPln(412)).toBe('412 zł');
    expect(formatDays(1)).toBe('dzień');
    expect(formatDays(12)).toBe('dni');
  });
});
