import { computeReadiness, soonLabel } from '../src/domain/readiness';
import type { CareEvent } from '../src/domain/models';
import {
  TODAY,
  calmEvents,
  car,
  emptyEvents,
  overdueEvents,
  sampleEvents,
} from './fixtures';

const odometer = car.odometerKm;

describe('readiness', () => {
  it('scores the sample data at 58 and soon', () => {
    const result = computeReadiness(sampleEvents, TODAY, odometer);
    expect(result.score).toBe(58);
    expect(result.state).toBe('soon');
    expect(result.stateLabel).toBe('Jedna rzecz do ogarnięcia');
  });

  it('scores 88 and calm after the soon event is removed', () => {
    const remaining = sampleEvents.filter((item) => item.id !== 'service');
    const result = computeReadiness(remaining, TODAY, odometer);
    expect(result.score).toBe(88);
    expect(result.state).toBe('calm');
    expect(result.stateLabel).toBe('Wszystko pod kontrolą');
  });

  it('floors the score at zero', () => {
    const manyOverdue: CareEvent[] = [
      {
        id: 'a',
        kind: 'service',
        title: 'a',
        detail: 'a',
        dueAt: '2026-12-01',
      },
      {
        id: 'b',
        kind: 'insurance',
        title: 'b',
        detail: 'b',
        dueAt: '2026-12-02',
      },
    ];
    expect(computeReadiness(manyOverdue, TODAY, odometer).score).toBe(0);
  });

  it('lets an overdue event win the label over a soon one', () => {
    const result = computeReadiness(overdueEvents, TODAY, odometer);
    expect(result.state).toBe('overdue');
    expect(result.stateLabel).toBe('Czas działać');
  });

  it('keeps the label calm when only upcoming events exist', () => {
    const result = computeReadiness(calmEvents, TODAY, odometer);
    expect(result.score).toBe(88);
    expect(result.state).toBe('calm');
  });

  it('treats no events as a perfect score', () => {
    expect(computeReadiness(emptyEvents, TODAY, odometer)).toEqual({
      score: 100,
      state: 'calm',
      stateLabel: 'Wszystko pod kontrolą',
    });
  });

  it('pluralises the soon label', () => {
    expect(soonLabel(1)).toBe('Jedna rzecz do ogarnięcia');
    expect(soonLabel(2)).toBe('Dwie rzeczy do ogarnięcia');
    expect(soonLabel(4)).toBe('Cztery rzeczy do ogarnięcia');
    expect(soonLabel(5)).toBe('5 rzeczy do ogarnięcia');
  });
});
