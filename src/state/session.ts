import { addDays } from '../domain/dates';
import type { Car, SessionAction, SessionState } from '../domain/models';

export const ODOMETER_STEP_KM = 500;
const ODOMETER_MAX_KM = 1_000_000;

export function initSession(car: Car): SessionState {
  return { odometerKm: car.odometerKm, snoozedUntil: {} };
}

/** The reducer stays clock-free: a snooze action carries its own `until` date. */
export function sessionReducer(
  state: SessionState,
  action: SessionAction,
): SessionState {
  switch (action.type) {
    case 'odometer':
      return {
        ...state,
        odometerKm: Math.max(
          0,
          Math.min(ODOMETER_MAX_KM, state.odometerKm + action.delta),
        ),
      };
    case 'snooze':
      return {
        ...state,
        snoozedUntil: { ...state.snoozedUntil, [action.id]: action.until },
      };
    default:
      return state;
  }
}

export function snoozeUntil(today: string, days = 7): string {
  return addDays(today, days);
}
