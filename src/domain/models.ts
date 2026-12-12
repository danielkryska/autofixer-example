export type IsoDate = string; // "2026-12-12"

export interface Profile {
  name: string;
}

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  plate: string;
  odometerKm: number;
  monthlyKm: number;
}

export type CareEventKind =
  'service' | 'inspection' | 'insurance' | 'tyres' | 'wipers' | 'fluids';

export interface CareEvent {
  id: string;
  kind: CareEventKind;
  title: string;
  detail: string;
  note?: string;
  dueAt?: IsoDate;
  dueKm?: number;
}

export interface SpendMonth {
  month: IsoDate;
  totalPln: number;
  note?: string;
}

export type ImageKey = 'engine' | 'winterRoad' | 'garage';

export interface Insight {
  id: string;
  eyebrow: string;
  title?: string; // required for static, generated for spendDelta
  body?: string; // required for static, generated for spendDelta
  kind?: 'spendDelta';
  imageKey: ImageKey;
}

export interface AppData {
  profile: Profile;
  car: Car;
  events: CareEvent[];
  spend: SpendMonth[];
  insights: Insight[];
}

export interface SessionState {
  odometerKm: number;
  snoozedUntil: Record<string, IsoDate>;
}

export type SessionAction =
  | { type: 'odometer'; delta: number }
  | { type: 'snooze'; id: string; until: IsoDate };

export type Urgency = 'overdue' | 'soon' | 'upcoming' | 'later';

export type ReadinessState = 'calm' | 'soon' | 'overdue';
