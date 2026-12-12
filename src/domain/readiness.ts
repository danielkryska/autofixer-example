import type { CareEvent, IsoDate, ReadinessState } from './models';
import { classify } from './urgency';

export interface Readiness {
  score: number;
  state: ReadinessState;
  stateLabel: string;
}

export function soonLabel(count: number): string {
  switch (count) {
    case 0:
      return 'Wszystko pod kontrolą';
    case 1:
      return 'Jedna rzecz do ogarnięcia';
    case 2:
      return 'Dwie rzeczy do ogarnięcia';
    case 3:
      return 'Trzy rzeczy do ogarnięcia';
    case 4:
      return 'Cztery rzeczy do ogarnięcia';
    default:
      return `${count} rzeczy do ogarnięcia`;
  }
}

export function computeReadiness(
  events: CareEvent[],
  today: IsoDate,
  odometerKm: number,
): Readiness {
  let penalty = 0;
  let overdue = 0;
  let soon = 0;

  for (const event of events) {
    const { urgency, weight } = classify(event, today, odometerKm);
    penalty += weight;
    if (urgency === 'overdue') {
      overdue += 1;
    } else if (urgency === 'soon') {
      soon += 1;
    }
  }

  const score = Math.max(0, Math.min(100, 100 - penalty));

  if (overdue > 0) {
    return { score, state: 'overdue', stateLabel: 'Czas działać' };
  }
  if (soon > 0) {
    return { score, state: 'soon', stateLabel: soonLabel(soon) };
  }
  return { score, state: 'calm', stateLabel: 'Wszystko pod kontrolą' };
}
