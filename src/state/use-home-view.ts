import { useMemo } from 'react';

import { buildHomeView, type HomeView } from '../domain/home-view';
import type { AppData, IsoDate, SessionState } from '../domain/models';

export function useHomeView(
  data: AppData,
  session: SessionState,
  today: IsoDate,
): HomeView {
  return useMemo(
    () => buildHomeView(data, session, today),
    [data, session, today],
  );
}
