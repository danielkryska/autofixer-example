import { dueLabel, classify } from './urgency';
import type { CareEvent, IsoDate, Urgency } from './models';

const RANK: Record<Urgency, number> = {
  overdue: 0,
  soon: 1,
  upcoming: 2,
  later: 3,
};

export interface FeedItem {
  event: CareEvent;
  urgency: Urgency;
  daysLeft: number | null;
  kmLeft: number | null;
  dueLabel: string;
}

function nullsLast(a: number | null, b: number | null): number {
  if (a === b) {
    return 0;
  }
  if (a === null) {
    return 1;
  }
  if (b === null) {
    return -1;
  }
  return a - b;
}

export function isActive(
  event: CareEvent,
  snoozedUntil: Record<string, IsoDate>,
  today: IsoDate,
): boolean {
  const until = snoozedUntil[event.id];
  return until === undefined || until <= today;
}

export function activeEvents(
  events: CareEvent[],
  snoozedUntil: Record<string, IsoDate>,
  today: IsoDate,
): CareEvent[] {
  return events.filter((event) => isActive(event, snoozedUntil, today));
}

export function sortFeed(
  events: CareEvent[],
  today: IsoDate,
  odometerKm: number,
): FeedItem[] {
  const items: FeedItem[] = events.map((event) => {
    const info = classify(event, today, odometerKm);
    return {
      event,
      urgency: info.urgency,
      daysLeft: info.daysLeft,
      kmLeft: info.kmLeft,
      dueLabel: dueLabel(event, today, odometerKm),
    };
  });

  return items.sort((a, b) => {
    const byRank = RANK[a.urgency] - RANK[b.urgency];
    if (byRank !== 0) {
      return byRank;
    }
    const byDays = nullsLast(a.daysLeft, b.daysLeft);
    if (byDays !== 0) {
      return byDays;
    }
    const byKm = nullsLast(a.kmLeft, b.kmLeft);
    if (byKm !== 0) {
      return byKm;
    }
    return a.event.id.localeCompare(b.event.id);
  });
}
