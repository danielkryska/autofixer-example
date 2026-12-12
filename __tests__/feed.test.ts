import { activeEvents, sortFeed } from '../src/domain/feed';
import { buildHomeView } from '../src/domain/home-view';
import type { CareEvent, SessionState } from '../src/domain/models';
import {
  TODAY,
  calmEvents,
  car,
  emptyEvents,
  event,
  sampleData,
  sampleEvents,
} from './fixtures';

const odometer = car.odometerKm;

function ids(items: { event: CareEvent }[]): string[] {
  return items.map((item) => item.event.id);
}

describe('feed ordering', () => {
  it('orders overdue → soon → upcoming → later', () => {
    const events = [
      event({ id: 'later', dueAt: '2027-06-01' }),
      event({ id: 'upcoming', dueAt: '2027-01-22' }),
      event({ id: 'soon', dueAt: '2026-12-20' }),
      event({ id: 'overdue', dueAt: '2026-12-01' }),
    ];
    expect(ids(sortFeed(events, TODAY, odometer))).toEqual([
      'overdue',
      'soon',
      'upcoming',
      'later',
    ]);
  });

  it('breaks ties by days, then km, then id', () => {
    const events = [
      event({ id: 'b', dueAt: '2026-12-20', dueKm: 119200 }),
      event({ id: 'a', dueAt: '2026-12-20', dueKm: 118500 }),
      event({ id: 'c', dueAt: '2026-12-18' }),
      event({ id: 'd', dueKm: 119000 }),
    ];
    expect(ids(sortFeed(events, TODAY, odometer))).toEqual([
      'c',
      'a',
      'b',
      'd',
    ]);
  });

  it('puts an event without days after one with days when km ties', () => {
    const events = [
      event({ id: 'date-only', dueAt: '2026-12-20' }),
      event({ id: 'both', dueAt: '2026-12-20', dueKm: 118000 }),
      event({ id: 'km-only', dueKm: 118000 }),
    ];
    const result = ids(sortFeed(events, TODAY, odometer));
    expect(result[0]).toBe('both');
    expect(result).toContain('date-only');
    expect(result).toContain('km-only');
  });

  it('filters snoozed events and restores them after the date', () => {
    const snoozed: Record<string, string> = { service: '2026-12-19' };
    expect(
      activeEvents(sampleEvents, snoozed, TODAY).map((item) => item.id),
    ).not.toContain('service');
    expect(
      activeEvents(sampleEvents, snoozed, '2026-12-19').map((item) => item.id),
    ).toContain('service');
    expect(
      activeEvents(sampleEvents, snoozed, '2026-12-20').map((item) => item.id),
    ).toContain('service');
  });
});

describe('buildHomeView', () => {
  const session: SessionState = { odometerKm: odometer, snoozedUntil: {} };

  it('returns the sample view', () => {
    const view = buildHomeView(sampleData, session, TODAY);
    expect(view.score).toBe(58);
    expect(view.stateLabel).toBe('Jedna rzecz do ogarnięcia');
    expect(view.nearest).toEqual({
      title: 'Przegląd okresowy',
      dueLabel: 'za 12 dni · 500 km',
    });
    expect(view.items).toHaveLength(6);
    expect(view.allClear).toBe(false);
  });

  it('shows all-clear when everything is snoozed', () => {
    const all: Record<string, string> = {};
    for (const item of sampleEvents) {
      all[item.id] = '2026-12-19';
    }
    const view = buildHomeView(
      sampleData,
      { odometerKm: odometer, snoozedUntil: all },
      TODAY,
    );
    expect(view.allClear).toBe(true);
    expect(view.items).toHaveLength(0);
    expect(view.nearest).toBeNull();
    expect(view.state).toBe('calm');
    expect(view.score).toBe(100);
  });

  it('shows all-clear for empty data', () => {
    const view = buildHomeView(
      { ...sampleData, events: emptyEvents },
      session,
      TODAY,
    );
    expect(view.allClear).toBe(true);
    expect(view.stateLabel).toBe('Wszystko pod kontrolą');
  });

  it('keeps calm data calm with a nearest upcoming event', () => {
    const view = buildHomeView(
      { ...sampleData, events: calmEvents },
      session,
      TODAY,
    );
    expect(view.state).toBe('calm');
    expect(view.nearest?.title).toBe('Badanie techniczne');
  });
});
