import { StyleSheet, View } from 'react-native';

import type { ReadinessState } from '../../domain/models';
import { OdometerStepper } from './OdometerStepper';
import { ReadinessRing } from '../../ui/ReadinessRing';
import { AppText } from '../../ui/text';
import { colors, radius, statusColor } from '../../ui/tokens';

interface StatusCardProps {
  score: number;
  state: ReadinessState;
  stateLabel: string;
  nearest: { title: string; dueLabel: string } | null;
  odometerKm: number;
  onOdometerStep: (delta: number) => void;
}

export function StatusCard({
  score,
  state,
  stateLabel,
  nearest,
  odometerKm,
  onOdometerStep,
}: StatusCardProps) {
  const accent = statusColor(state);

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <ReadinessRing score={score} state={state} stateLabel={stateLabel} />
        <View style={styles.copy}>
          <View
            style={[styles.dot, { backgroundColor: accent }]}
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
          <AppText variant="h3" maxFontSizeMultiplier={1.4}>
            {stateLabel}
          </AppText>
          {nearest ? (
            <>
              <AppText variant="meta" style={styles.nearestTitle}>
                {nearest.title}
              </AppText>
              <AppText
                variant="figure"
                maxFontSizeMultiplier={1.2}
                style={[
                  styles.dueLabel,
                  state === 'overdue' && { color: colors.late },
                ]}
              >
                {nearest.dueLabel}
              </AppText>
            </>
          ) : null}
        </View>
      </View>

      <OdometerStepper value={odometerKm} onStep={onOdometerStep} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    padding: 20,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  copy: {
    flex: 1,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginBottom: 8,
  },
  nearestTitle: {
    marginTop: 6,
  },
  dueLabel: {
    marginTop: 2,
  },
});
