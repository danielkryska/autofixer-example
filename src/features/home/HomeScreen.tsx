import { useReducer, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  ScrollView,
  StyleSheet,
  View,
  findNodeHandle,
  type HostInstance,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { appData } from '../../data/repository';
import { todayIso } from '../../domain/dates';
import {
  ShuffleBag,
  fallbackInsight,
  resolveInsight,
  type ResolvedInsight,
} from '../../domain/insights';
import { haptics } from '../../platform/haptics';
import { initSession, sessionReducer, snoozeUntil } from '../../state/session';
import { useHomeView } from '../../state/use-home-view';
import { AppText } from '../../ui/text';
import { colors, layout } from '../../ui/tokens';
import { InsightSheet } from '../insight/InsightSheet';
import { BottomCTA } from './BottomCTA';
import { FeedSection } from './FeedSection';
import { Header } from './Header';
import { StatusCard } from './StatusCard';

export function HomeScreen() {
  const today = todayIso();
  const [session, dispatch] = useReducer(
    sessionReducer,
    appData.car,
    initSession,
  );
  const view = useHomeView(appData, session, today);

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [openCount, setOpenCount] = useState(0);
  const [insight, setInsight] = useState<ResolvedInsight>(fallbackInsight);
  const ctaRef = useRef<HostInstance>(null);

  const bagRef = useRef<ShuffleBag | null>(null);
  if (bagRef.current === null) {
    bagRef.current = new ShuffleBag(appData.insights.map((item) => item.id));
  }

  const toggleExpanded = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  const snooze = (id: string) => {
    dispatch({ type: 'snooze', id, until: snoozeUntil(today) });
    setExpandedId(null);
    haptics.snooze();
  };

  const openSheet = () => {
    haptics.sheetOpen();
    const id = bagRef.current?.next() ?? null;
    const source = appData.insights.find((item) => item.id === id);
    setInsight(resolveInsight(source, appData.spend, today));
    setOpenCount((count) => count + 1);
  };

  const handleDismiss = () => {
    haptics.sheetClose();
    const node = findNodeHandle(ctaRef.current);
    if (node != null) {
      setTimeout(() => AccessibilityInfo.setAccessibilityFocus(node), 80);
    }
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <View style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Header todayLabel={view.todayLabel} car={view.car} />
          <View style={styles.content}>
            <AppText
              variant="h2"
              style={styles.greeting}
              maxFontSizeMultiplier={1.4}
            >
              Cześć, {view.profile.name}.
            </AppText>

            <StatusCard
              score={view.score}
              state={view.state}
              stateLabel={view.stateLabel}
              nearest={view.nearest}
              odometerKm={session.odometerKm}
              onOdometerStep={(delta) => dispatch({ type: 'odometer', delta })}
            />

            <FeedSection
              items={view.items}
              allClear={view.allClear}
              expandedId={expandedId}
              onToggle={toggleExpanded}
              onSnooze={snooze}
            />
          </View>
        </ScrollView>

        <BottomCTA onPress={openSheet} ctaRef={ctaRef} />
      </View>

      <InsightSheet
        openCount={openCount}
        insight={insight}
        months={appData.spend}
        onDismiss={handleDismiss}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  content: {
    paddingHorizontal: layout.gutter,
  },
  greeting: {
    marginTop: 24,
  },
});
