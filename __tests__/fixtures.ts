import type {
  AppData,
  CareEvent,
  Car,
  Insight,
  SpendMonth,
} from '../src/domain/models';

export const TODAY = '2026-12-12';

export const car: Car = {
  id: 'car-1',
  make: 'Toyota',
  model: 'Corolla',
  year: 2019,
  plate: 'KR 12345',
  odometerKm: 118400,
  monthlyKm: 1200,
};

export const sampleEvents: CareEvent[] = [
  {
    id: 'service',
    kind: 'service',
    title: 'Przegląd okresowy',
    detail: 'Olej i filtr · interwał 15 000 km',
    note: 'Ostatnia wymiana przy 105 000 km.',
    dueAt: '2026-12-24',
    dueKm: 118900,
  },
  {
    id: 'insurance',
    kind: 'insurance',
    title: 'Ubezpieczenie OC',
    detail: 'Odnowienie polisy · porównaj ofertę',
    note: 'Polisa kończy się 22 stycznia.',
    dueAt: '2027-01-22',
  },
  {
    id: 'inspection',
    kind: 'inspection',
    title: 'Badanie techniczne',
    detail: 'Ważne do 3 lutego',
    dueAt: '2027-02-03',
  },
  {
    id: 'wipers',
    kind: 'wipers',
    title: 'Pióra wycieraczek',
    detail: 'Zima · sprawdź stan gumy',
    dueAt: '2027-02-20',
  },
  {
    id: 'tyres',
    kind: 'tyres',
    title: 'Opony letnie',
    detail: 'Po sezonie zimowym · umów termin',
    dueAt: '2027-03-15',
  },
  {
    id: 'fluids',
    kind: 'fluids',
    title: 'Płyn hamulcowy',
    detail: 'Wymiana co 2 lata · ostatnia 2025',
    dueAt: '2027-06-01',
  },
];

export const sampleSpend: SpendMonth[] = [
  { month: '2026-07-01', totalPln: 380 },
  { month: '2026-08-01', totalPln: 620, note: 'serwis i klocki' },
  { month: '2026-09-01', totalPln: 410 },
  { month: '2026-10-01', totalPln: 505, note: 'przegląd' },
  { month: '2026-11-01', totalPln: 610, note: 'serwis' },
  { month: '2026-12-01', totalPln: 412 },
];

export const sampleInsights: Insight[] = [
  {
    id: 'tyre-pressure',
    eyebrow: 'ZIMA',
    title: 'Ciśnienie spada z temperaturą',
    body: 'Sprawdź je, zanim przyjdzie mróz.',
    imageKey: 'winterRoad',
  },
  {
    id: 'spend-delta',
    eyebrow: 'TWOJE DANE',
    kind: 'spendDelta',
    imageKey: 'garage',
  },
  {
    id: 'cold-engine',
    eyebrow: 'OSZCZĘDZANIE',
    title: 'Zimny silnik pali więcej',
    body: 'Delikatny start wystarczy.',
    imageKey: 'engine',
  },
  {
    id: 'garage-day',
    eyebrow: 'SPRZĘT',
    title: 'Wycieraczki mają rok',
    body: 'Guma twardnieje od słońca i mrozu.',
    imageKey: 'garage',
  },
];

export const sampleData: AppData = {
  profile: { name: 'Marta' },
  car,
  events: sampleEvents,
  spend: sampleSpend,
  insights: sampleInsights,
};

/** No event within 45 days: everything is later, the screen is calm. */
export const calmEvents: CareEvent[] = [
  {
    id: 'inspection',
    kind: 'inspection',
    title: 'Badanie techniczne',
    detail: 'Ważne do 3 lutego',
    dueAt: '2027-01-22',
  },
];

/** One event one day past its date, plus one soon event. */
export const overdueEvents: CareEvent[] = [
  {
    id: 'service',
    kind: 'service',
    title: 'Przegląd okresowy',
    detail: 'Olej i filtr',
    dueAt: '2026-12-11',
  },
  {
    id: 'insurance',
    kind: 'insurance',
    title: 'Ubezpieczenie OC',
    detail: 'Odnowienie polisy',
    dueAt: '2026-12-20',
  },
];

export const emptyEvents: CareEvent[] = [];

function event(overrides: Partial<CareEvent> & { id: string }): CareEvent {
  return {
    kind: 'service',
    title: overrides.id,
    detail: 'detail',
    ...overrides,
  };
}

export { event };
