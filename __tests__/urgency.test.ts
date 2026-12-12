import { classify, dueLabel } from '../src/domain/urgency';
import type { CareEvent } from '../src/domain/models';
import { TODAY, car, event } from './fixtures';

const odometer = car.odometerKm;

function byDays(days: number): CareEvent {
  const dueAt = new Date(Date.UTC(2026, 11, 12) + days * 86_400_000)
    .toISOString()
    .slice(0, 10);
  return event({ id: `days-${days}`, dueAt });
}

function byKm(km: number): CareEvent {
  return event({ id: `km-${km}`, dueKm: odometer + km });
}

describe('urgency bands', () => {
  it.each([
    [0, 'soon'],
    [14, 'soon'],
    [15, 'upcoming'],
    [45, 'upcoming'],
    [46, 'later'],
  ])('classifies %i days left as %s', (days, band) => {
    expect(classify(byDays(days), TODAY, odometer).urgency).toBe(band);
  });

  it.each([
    [0, 'soon'],
    [1000, 'soon'],
    [1001, 'upcoming'],
    [5000, 'upcoming'],
    [5001, 'later'],
  ])('classifies %i km left as %s', (km, band) => {
    expect(classify(byKm(km), TODAY, odometer).urgency).toBe(band);
  });

  it('lets the tighter signal win when both date and km exist', () => {
    const sample = event({
      id: 'both',
      dueAt: '2027-01-11', // 30 days → upcoming on its own
      dueKm: 118700, // 300 km → soon
    });
    expect(classify(sample, TODAY, odometer).urgency).toBe('soon');
    expect(dueLabel(sample, TODAY, odometer)).toBe('za 30 dni · 300 km');
  });

  it('treats a past date or mileage as overdue', () => {
    expect(classify(byDays(-3), TODAY, odometer).urgency).toBe('overdue');
    expect(classify(byKm(-200), TODAY, odometer).urgency).toBe('overdue');
  });
});

describe('due labels', () => {
  it('labels both signals', () => {
    expect(dueLabel(byDays(12), TODAY, odometer)).toBe('za 12 dni');
    expect(
      dueLabel(
        event({ id: 'both', dueAt: '2026-12-24', dueKm: 118900 }),
        TODAY,
        odometer,
      ),
    ).toBe('za 12 dni · 500 km');
  });

  it('labels a date-only and a km-only event', () => {
    expect(dueLabel(byDays(41), TODAY, odometer)).toBe('za 41 dni');
    expect(dueLabel(byKm(500), TODAY, odometer)).toBe('za 500 km');
  });

  it('says dziś when the tighter signal is zero', () => {
    expect(dueLabel(byDays(0), TODAY, odometer)).toBe('dziś');
    expect(dueLabel(byKm(0), TODAY, odometer)).toBe('dziś');
    expect(
      dueLabel(
        event({ id: 'both-zero', dueAt: '2026-12-12', dueKm: 118400 }),
        TODAY,
        odometer,
      ),
    ).toBe('dziś');
  });

  it('labels an overdue event', () => {
    expect(dueLabel(byDays(-3), TODAY, odometer)).toBe('3 dni po terminie');
    expect(dueLabel(byDays(-1), TODAY, odometer)).toBe('1 dzień po terminie');
    expect(dueLabel(byKm(-200), TODAY, odometer)).toBe('200 km po terminie');
  });
});
