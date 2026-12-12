import { capitalize, formatPln, formatMonthNominative } from './dates';
import type { ImageKey, Insight, IsoDate, SpendMonth } from './models';

export interface ResolvedInsight {
  eyebrow: string;
  title: string;
  body: string;
  imageKey: ImageKey;
}

export const fallbackInsight: ResolvedInsight = {
  eyebrow: 'WSKAZÓWKA',
  title: 'Dbaj o auto po swojemu',
  body: 'Zapisuj przebieg i terminy — reszta przyjdzie sama.',
  imageKey: 'garage',
};

function shuffle<T>(values: T[], rng: () => number): T[] {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Fisher–Yates shuffle bag: every insight appears once per cycle and a draw never
 * immediately repeats the previous one.
 */
export class ShuffleBag {
  private readonly ids: string[];
  private readonly rng: () => number;
  private queue: string[] = [];
  private last: string | null = null;

  constructor(ids: string[], rng: () => number = Math.random) {
    this.ids = [...ids];
    this.rng = rng;
  }

  next(): string | null {
    if (this.ids.length === 0) {
      return null;
    }
    if (this.ids.length === 1) {
      return this.ids[0];
    }
    if (this.queue.length === 0) {
      this.queue = shuffle(this.ids, this.rng);
      if (this.queue[0] === this.last) {
        [this.queue[0], this.queue[1]] = [this.queue[1], this.queue[0]];
      }
    }
    const id = this.queue.shift() ?? null;
    this.last = id;
    return id;
  }
}

interface SpendDelta {
  title: string;
  body: string;
}

export function spendDelta(
  spend: SpendMonth[],
  today: IsoDate,
): SpendDelta | null {
  // The current month is still running, so the honest comparison is the last
  // two completed months.
  const completed = spend.filter(
    (month) => month.month.slice(0, 7) !== today.slice(0, 7),
  );
  if (completed.length < 2) {
    return null;
  }
  const sorted = [...completed].sort((a, b) => a.month.localeCompare(b.month));
  const prev = sorted[sorted.length - 2];
  const last = sorted[sorted.length - 1];
  if (prev.totalPln <= 0) {
    return null;
  }

  const delta = last.totalPln - prev.totalPln;
  const pct = Math.round((Math.abs(delta) / prev.totalPln) * 100);
  const lastMonth = formatMonthNominative(last.month);
  const prevMonth = formatMonthNominative(prev.month);

  const title = `${capitalize(lastMonth)} był ${
    delta >= 0 ? 'droższy' : 'tańszy'
  } o ${pct}%`;

  let body =
    `Twój ${lastMonth} kosztował ${formatPln(last.totalPln)} — o ` +
    `${formatPln(Math.abs(delta))} ${delta >= 0 ? 'więcej' : 'mniej'} niż ` +
    `${prevMonth}.`;
  if (last.note) {
    body += ` Największa pozycja: ${last.note}.`;
  }

  return { title, body };
}

export function resolveInsight(
  insight: Insight | undefined,
  spend: SpendMonth[],
  today: IsoDate,
): ResolvedInsight {
  if (!insight) {
    return fallbackInsight;
  }

  if (insight.kind === 'spendDelta') {
    const generated = spendDelta(spend, today);
    if (!generated) {
      return fallbackInsight;
    }
    return {
      eyebrow: insight.eyebrow,
      title: generated.title,
      body: generated.body,
      imageKey: insight.imageKey,
    };
  }

  if (!insight.title || !insight.body) {
    return fallbackInsight;
  }

  return {
    eyebrow: insight.eyebrow,
    title: insight.title,
    body: insight.body,
    imageKey: insight.imageKey,
  };
}
