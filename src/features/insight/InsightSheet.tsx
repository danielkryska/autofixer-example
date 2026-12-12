import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { X } from 'lucide-react-native';
import { useEffect, useRef, type ComponentRef } from 'react';
import {
  AccessibilityInfo,
  BackHandler,
  findNodeHandle,
  Pressable,
  StyleSheet,
  View,
  type HostInstance,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  useReducedMotion,
} from 'react-native-reanimated';

import type { ResolvedInsight } from '../../domain/insights';
import type { SpendMonth } from '../../domain/models';
import { durations, springs } from '../../motion/springs';
import { Button } from '../../ui/Button';
import { AppText } from '../../ui/text';
import { colors, layout, radius } from '../../ui/tokens';
import { InsightBlock } from './InsightBlock';
import { InsightImage } from './InsightImage';
import { SpendChart } from './SpendChart';

const SNAP_POINTS = ['56%', '92%'];

function renderBackdrop(props: BottomSheetBackdropProps) {
  return (
    <BottomSheetBackdrop
      {...props}
      appearsOnIndex={0}
      disappearsOnIndex={-1}
      opacity={0.5}
      pressBehavior="close"
    />
  );
}

interface InsightSheetProps {
  openCount: number;
  insight: ResolvedInsight;
  months: SpendMonth[];
  onDismiss: () => void;
}

type SheetRef = ComponentRef<typeof BottomSheetModal>;

export function InsightSheet({
  openCount,
  insight,
  months,
  onDismiss,
}: InsightSheetProps) {
  const sheetRef = useRef<SheetRef>(null);
  const titleRef = useRef<HostInstance>(null);
  const reduced = useReducedMotion();
  const backRef = useRef<{ remove: () => void } | null>(null);

  useEffect(() => {
    if (openCount === 0) {
      return;
    }
    sheetRef.current?.present();
    backRef.current?.remove();
    backRef.current = BackHandler.addEventListener('hardwareBackPress', () => {
      sheetRef.current?.dismiss();
      return true;
    });
  }, [openCount]);

  useEffect(() => () => backRef.current?.remove(), []);

  const handleDismiss = () => {
    backRef.current?.remove();
    backRef.current = null;
    onDismiss();
  };

  useEffect(() => {
    if (openCount === 0) {
      return;
    }
    const timer = setTimeout(() => {
      const node = findNodeHandle(titleRef.current);
      if (node != null) {
        AccessibilityInfo.setAccessibilityFocus(node);
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [openCount]);

  const entering = (index: number) =>
    reduced
      ? FadeIn.duration(durations.reducedFade)
      : FadeInDown.duration(durations.stagger).delay(
          index * durations.staggerStep,
        );

  return (
    <BottomSheetModal
      ref={sheetRef}
      snapPoints={SNAP_POINTS}
      enableDynamicSizing={false}
      enablePanDownToClose
      onDismiss={handleDismiss}
      backdropComponent={renderBackdrop}
      animationConfigs={springs.sheet}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.grabber}
    >
      <View style={styles.sheet} accessibilityViewIsModal>
        <View style={styles.header}>
          <AppText variant="eyebrow">Wgląd</AppText>
          <Pressable
            onPress={() => sheetRef.current?.dismiss()}
            accessibilityRole="button"
            accessibilityLabel="Zamknij panel"
            hitSlop={4}
            style={styles.close}
          >
            <X size={20} strokeWidth={1.75} color={colors.textMuted} />
          </Pressable>
        </View>

        <BottomSheetScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View key={openCount}>
            <Animated.View entering={entering(0)}>
              <InsightBlock insight={insight} titleRef={titleRef} />
            </Animated.View>
            <Animated.View entering={entering(1)}>
              <InsightImage imageKey={insight.imageKey} />
            </Animated.View>
            <Animated.View entering={entering(2)}>
              <SpendChart months={months} />
            </Animated.View>
          </View>
        </BottomSheetScrollView>

        <View style={styles.footer}>
          <Button
            label="Zamknij"
            accessibilityLabel="Zamknij panel"
            onPress={() => sheetRef.current?.dismiss()}
          />
        </View>
      </View>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  background: {
    backgroundColor: colors.raised,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
  },
  grabber: {
    width: 36,
    height: 4,
    backgroundColor: colors.line,
  },
  sheet: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.gutter,
    paddingTop: 4,
    paddingBottom: 4,
  },
  close: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: layout.gutter,
    paddingTop: 4,
    paddingBottom: 24,
  },
  footer: {
    paddingHorizontal: layout.gutter,
    paddingTop: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
});
