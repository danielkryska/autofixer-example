import { initSession, sessionReducer, snoozeUntil } from '../src/state/session';
import { TODAY, car } from './fixtures';

const start = initSession(car);

describe('session reducer', () => {
  it('starts from the car odometer with no snoozes', () => {
    expect(start).toEqual({ odometerKm: car.odometerKm, snoozedUntil: {} });
  });

  it('moves the odometer in 500 km steps', () => {
    const next = sessionReducer(start, { type: 'odometer', delta: 500 });
    expect(next.odometerKm).toBe(118900);
  });

  it('floors the odometer at zero and caps it at 1 000 000', () => {
    expect(
      sessionReducer(
        { ...start, odometerKm: 200 },
        { type: 'odometer', delta: -500 },
      ).odometerKm,
    ).toBe(0);
    expect(
      sessionReducer(
        { ...start, odometerKm: 999900 },
        { type: 'odometer', delta: 500 },
      ).odometerKm,
    ).toBe(1_000_000);
  });

  it('records a snooze without touching the odometer', () => {
    const until = snoozeUntil(TODAY);
    const next = sessionReducer(start, {
      type: 'snooze',
      id: 'service',
      until,
    });
    expect(next.snoozedUntil).toEqual({ service: '2026-12-19' });
    expect(next.odometerKm).toBe(start.odometerKm);
  });
});
