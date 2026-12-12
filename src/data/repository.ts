import type { AppData } from '../domain/models';
import raw from './sample-data.json';

const data = raw as AppData;

function assertShape(value: AppData): void {
  // Dev-time guard: an event without a date or a mileage can never be classified.
  for (const event of value.events) {
    if (!event.dueAt && event.dueKm == null) {
      throw new Error(`Event ${event.id} has neither dueAt nor dueKm`);
    }
  }
}

if (__DEV__) {
  assertShape(data);
}

export const appData: AppData = data;
