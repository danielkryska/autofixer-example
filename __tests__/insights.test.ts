import {
  ShuffleBag,
  fallbackInsight,
  resolveInsight,
  spendDelta,
} from '../src/domain/insights';
import type { Insight } from '../src/domain/models';
import { TODAY, sampleInsights, sampleSpend } from './fixtures';

function sequenceRng(values: number[]): () => number {
  let index = 0;
  return () => {
    const value = values[index % values.length];
    index += 1;
    return value;
  };
}

describe('ShuffleBag', () => {
  it('never repeats immediately and covers every item per cycle', () => {
    const ids = ['a', 'b', 'c', 'd'];
    const bag = new ShuffleBag(ids);

    const draws: string[] = [];
    for (let i = 0; i < 16; i += 1) {
      draws.push(bag.next() as string);
    }

    for (let i = 1; i < draws.length; i += 1) {
      expect(draws[i]).not.toBe(draws[i - 1]);
    }
    expect(new Set(draws.slice(0, 4))).toEqual(new Set(ids));
    expect(new Set(draws.slice(4, 8))).toEqual(new Set(ids));
  });

  it('swaps away an immediate repeat at a cycle boundary', () => {
    // Cycle one shuffles to a,b,c; cycle two would start with c again.
    const bag = new ShuffleBag(
      ['a', 'b', 'c'],
      sequenceRng([0.9, 0.9, 0.1, 0.9]),
    );
    const draws = [
      bag.next(),
      bag.next(),
      bag.next(),
      bag.next(),
      bag.next(),
      bag.next(),
    ];
    for (let i = 1; i < draws.length; i += 1) {
      expect(draws[i]).not.toBe(draws[i - 1]);
    }
  });

  it('returns null for an empty pool and repeats a single item', () => {
    expect(new ShuffleBag([]).next()).toBeNull();
    const single = new ShuffleBag(['only']);
    expect(single.next()).toBe('only');
    expect(single.next()).toBe('only');
  });
});

describe('spendDelta', () => {
  it('computes the sample month-over-month delta', () => {
    const result = spendDelta(sampleSpend, TODAY);
    expect(result).not.toBeNull();
    expect(result?.title).toBe('Listopad był droższy o 21%');
    expect(result?.body).toContain('610 zł');
    expect(result?.body).toContain('105 zł');
    expect(result?.body).toContain('październik');
    expect(result?.body).toContain('Największa pozycja: serwis.');
  });

  it('needs at least two months', () => {
    expect(spendDelta(sampleSpend.slice(0, 1), TODAY)).toBeNull();
    expect(spendDelta([], TODAY)).toBeNull();
  });

  it('rejects a zero previous month', () => {
    expect(
      spendDelta(
        [
          { month: '2026-10-01', totalPln: 0 },
          { month: '2026-11-01', totalPln: 200 },
        ],
        TODAY,
      ),
    ).toBeNull();
  });
});

describe('resolveInsight', () => {
  const spendItem = sampleInsights.find((item) => item.id === 'spend-delta');

  it('returns a static insight unchanged', () => {
    const staticItem = sampleInsights[0];
    expect(resolveInsight(staticItem, sampleSpend, TODAY)).toEqual({
      eyebrow: staticItem.eyebrow,
      title: staticItem.title,
      body: staticItem.body,
      imageKey: staticItem.imageKey,
    });
  });

  it('generates the spend insight', () => {
    const resolved = resolveInsight(spendItem, sampleSpend, TODAY);
    expect(resolved.title).toBe('Listopad był droższy o 21%');
    expect(resolved.eyebrow).toBe('TWOJE DANE');
  });

  it('falls back for a missing, malformed or empty spend item', () => {
    expect(resolveInsight(undefined, sampleSpend, TODAY)).toEqual(
      fallbackInsight,
    );
    expect(resolveInsight(spendItem, sampleSpend.slice(0, 1), TODAY)).toEqual(
      fallbackInsight,
    );

    const malformed: Insight = {
      id: 'broken',
      eyebrow: 'TEST',
      imageKey: 'engine',
    };
    expect(resolveInsight(malformed, sampleSpend, TODAY)).toEqual(
      fallbackInsight,
    );
  });
});
