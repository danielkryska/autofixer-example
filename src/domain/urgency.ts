import { calendarDaysBetween, formatDays, formatKm } from './dates';
import type { CareEvent, IsoDate, Urgency } from './models';

const WEIGHTS: Record<Urgency, number> = {
  overdue: 55,
  soon: 30,
  upcoming: 12,
  later: 0,
};

export interface UrgencyInfo {
  urgency: Urgency;
  daysLeft: number | null;
  kmLeft: number | null;
  weight: number;
}

export function signals(event: CareEvent, today: IsoDate, odometerKm: number) {
  return {
    daysLeft: event.dueAt ? calendarDaysBetween(today, event.dueAt) : null,
    kmLeft: event.dueKm != null ? event.dueKm - odometerKm : null,
  };
}

export function classify(
  event: CareEvent,
  today: IsoDate,
  odometerKm: number,
): UrgencyInfo {
  const { daysLeft, kmLeft } = signals(event, today, odometerKm);

  let urgency: Urgency = 'later';
  // Evaluate overdue first, then soon, then upcoming: the tighter signal wins.
  if ((daysLeft !== null && daysLeft < 0) || (kmLeft !== null && kmLeft < 0)) {
    urgency = 'overdue';
  } else if (
    (daysLeft !== null && daysLeft <= 14) ||
    (kmLeft !== null && kmLeft <= 1_000)
  ) {
    urgency = 'soon';
  } else if (
    (daysLeft !== null && daysLeft <= 45) ||
    (kmLeft !== null && kmLeft <= 5_000)
  ) {
    urgency = 'upcoming';
  }

  return { urgency, daysLeft, kmLeft, weight: WEIGHTS[urgency] };
}

export function dueLabel(
  event: CareEvent,
  today: IsoDate,
  odometerKm: number,
): string {
  const { daysLeft, kmLeft } = signals(event, today, odometerKm);

  if (daysLeft !== null && daysLeft < 0) {
    const overdue = Math.abs(daysLeft);
    return `${overdue} ${formatDays(overdue)} po terminie`;
  }
  if (kmLeft !== null && kmLeft < 0) {
    return `${formatKm(Math.abs(kmLeft))} km po terminie`;
  }
  if (daysLeft === 0 || kmLeft === 0) {
    return 'dziś';
  }
  if (daysLeft !== null && kmLeft !== null) {
    return `za ${daysLeft} ${formatDays(daysLeft)} · ${formatKm(kmLeft)} km`;
  }
  if (daysLeft !== null) {
    return `za ${daysLeft} ${formatDays(daysLeft)}`;
  }
  if (kmLeft !== null) {
    return `za ${formatKm(kmLeft)} km`;
  }
  return 'bez terminu';
}
