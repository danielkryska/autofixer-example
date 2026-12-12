import { useMemo, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { FadeIn } from 'react-native-reanimated';
import Svg, { Line, Rect } from 'react-native-svg';

import {
  formatMonthGenitive,
  formatMonthNominative,
  formatPln,
  formatShortMonth,
} from '../../domain/dates';
import type { SpendMonth } from '../../domain/models';
import { haptics } from '../../platform/haptics';
import { AppText } from '../../ui/text';
import { colors, fonts } from '../../ui/tokens';

const PLOT_HEIGHT = 148;
const GAP = 10;

interface SpendChartProps {
  months: SpendMonth[];
}

export function SpendChart({ months }: SpendChartProps) {
  const sorted = useMemo(
    () => [...months].sort((a, b) => a.month.localeCompare(b.month)),
    [months],
  );
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState(Math.max(0, sorted.length - 1));

  if (sorted.length === 0) {
    return null;
  }

  const max = Math.max(1, ...sorted.map((month) => month.totalPln));
  const total = sorted.reduce((sum, month) => sum + month.totalPln, 0);
  const average = Math.round(total / sorted.length);
  const min = Math.min(...sorted.map((month) => month.totalPln));
  const maxValue = Math.max(...sorted.map((month) => month.totalPln));

  const barWidth =
    width > 0
      ? Math.max(1, (width - GAP * (sorted.length - 1)) / sorted.length)
      : 0;
  const slot = width / sorted.length;

  const handleSelect = (x: number) => {
    if (width === 0) {
      return;
    }
    const index = Math.max(
      0,
      Math.min(sorted.length - 1, Math.floor(x / slot)),
    );
    setSelected((current) => {
      if (current === index) {
        return current;
      }
      haptics.bar();
      return index;
    });
  };

  const pan = Gesture.Pan()
    .runOnJS(true)
    .activeOffsetX([-8, 8])
    .failOffsetY([-16, 16])
    .onBegin((event) => handleSelect(event.x))
    .onUpdate((event) => handleSelect(event.x));

  const onLayout = (event: LayoutChangeEvent) => {
    setWidth(event.nativeEvent.layout.width);
  };

  const current = sorted[Math.min(selected, sorted.length - 1)];
  const first = sorted[0];
  const last = sorted[sorted.length - 1];

  const summary =
    `Koszty od ${formatMonthGenitive(first.month)} do ${formatMonthGenitive(
      last.month,
    )} ${last.month.slice(0, 4)}: od ${min} do ${maxValue} złotych, ` +
    `średnio ${average}. Wybrany ${formatMonthNominative(
      current.month,
    )}: ${current.totalPln} złotych.`;

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <AppText variant="eyebrow">Koszt utrzymania</AppText>
        <Animated.View key={current.month} entering={FadeIn.duration(90)}>
          <AppText variant="figure">
            {formatMonthNominative(current.month)} ·{' '}
            {formatPln(current.totalPln)}
          </AppText>
        </Animated.View>
      </View>

      <GestureDetector gesture={pan}>
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel={summary}
          onLayout={onLayout}
          style={styles.plot}
        >
          {width > 0 ? (
            <>
              <Svg width={width} height={PLOT_HEIGHT}>
                {sorted.map((month, index) => {
                  const height = Math.max(
                    4,
                    Math.round((month.totalPln / max) * PLOT_HEIGHT),
                  );
                  return (
                    <Rect
                      key={month.month}
                      x={index * (barWidth + GAP)}
                      y={PLOT_HEIGHT - height}
                      width={barWidth}
                      height={height}
                      rx={3}
                      fill={index === selected ? colors.bone : colors.chartBar}
                    />
                  );
                })}
                <Line
                  x1={0}
                  x2={width}
                  y1={PLOT_HEIGHT - (average / max) * PLOT_HEIGHT}
                  y2={PLOT_HEIGHT - (average / max) * PLOT_HEIGHT}
                  stroke={colors.textFaint}
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                />
              </Svg>
              <View style={styles.labels}>
                {sorted.map((month) => (
                  <View key={month.month} style={{ width: barWidth }}>
                    <AppText style={styles.monthLabel}>
                      {formatShortMonth(month.month)}
                    </AppText>
                  </View>
                ))}
              </View>
            </>
          ) : null}
        </View>
      </GestureDetector>

      <AppText style={styles.average}>Średnia {formatPln(average)}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    marginTop: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  plot: {
    minHeight: PLOT_HEIGHT + 24,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  monthLabel: {
    fontFamily: fonts.mono,
    fontSize: 11,
    lineHeight: 14,
    color: colors.textFaint,
    textAlign: 'center',
  },
  average: {
    marginTop: 12,
    fontFamily: fonts.mono,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textFaint,
  },
});
