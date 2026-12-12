import { formatLongDate } from './dates';
import { activeEvents, sortFeed } from './feed';
import type {
  AppData,
  Car,
  CareEventKind,
  IsoDate,
  Profile,
  SessionState,
  Urgency,
} from './models';
import { computeReadiness } from './readiness';

export interface HomeViewItem {
  id: string;
  kind: CareEventKind;
  title: string;
  detail: string;
  note?: string;
  dueLabel: string;
  urgency: Urgency;
}

export interface HomeView {
  profile: Profile;
  car: Car;
  todayLabel: string;
  score: number;
  state: 'calm' | 'soon' | 'overdue';
  stateLabel: string;
  nearest: { title: string; dueLabel: string } | null;
  items: HomeViewItem[];
  allClear: boolean;
}

export function buildHomeView(
  data: AppData,
  session: SessionState,
  today: IsoDate,
): HomeView {
  const active = activeEvents(data.events, session.snoozedUntil, today);
  const feed = sortFeed(active, today, session.odometerKm);
  const readiness = computeReadiness(active, today, session.odometerKm);
  const nearestItem = feed[0];

  const items: HomeViewItem[] = feed.map(({ event, urgency, dueLabel }) => ({
    id: event.id,
    kind: event.kind,
    title: event.title,
    detail: event.detail,
    note: event.note,
    dueLabel,
    urgency,
  }));

  return {
    profile: data.profile,
    car: data.car,
    todayLabel: formatLongDate(today),
    score: readiness.score,
    state: readiness.state,
    stateLabel: readiness.stateLabel,
    nearest: nearestItem
      ? { title: nearestItem.event.title, dueLabel: nearestItem.dueLabel }
      : null,
    items,
    allClear: items.length === 0,
  };
}
