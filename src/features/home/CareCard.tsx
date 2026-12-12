import { StyleSheet, View } from 'react-native';
import Animated, {
  FadeIn,
  LinearTransition,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Clock } from 'lucide-react-native';

import type { HomeViewItem } from '../../domain/home-view';
import { durations } from '../../motion/springs';
import { PressableScale } from '../../ui/PressableScale';
import { CareIcon } from '../../ui/icons';
import { AppText } from '../../ui/text';
import { colors, radius } from '../../ui/tokens';

interface CareCardProps {
  item: HomeViewItem;
  expanded: boolean;
  onToggle: () => void;
  onSnooze: () => void;
}

export function CareCard({
  item,
  expanded,
  onToggle,
  onSnooze,
}: CareCardProps) {
  const reduced = useReducedMotion();
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);

  const removalStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const handleSnooze = () => {
    if (reduced) {
      onSnooze();
      return;
    }
    // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are mutable by design
    opacity.value = withTiming(0, { duration: durations.cardRemoval });
    // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are mutable by design
    scale.value = withTiming(
      0.98,
      { duration: durations.cardRemoval },
      (finished) => {
        if (finished) {
          runOnJS(onSnooze)();
        }
      },
    );
  };

  return (
    <Animated.View
      layout={LinearTransition.duration(durations.cardLayout)}
      style={[styles.card, removalStyle]}
    >
      <PressableScale
        onPress={onToggle}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        accessibilityHint="Pokazuje szczegóły i akcję"
        accessibilityLabel={`${item.title}, ${item.dueLabel}`}
        style={styles.pressArea}
      >
        <View style={styles.icon}>
          <CareIcon kind={item.kind} />
        </View>
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <AppText
              variant="h3"
              style={styles.title}
              maxFontSizeMultiplier={1.4}
            >
              {item.title}
            </AppText>
            <AppText
              variant="figure"
              maxFontSizeMultiplier={1.2}
              style={[
                styles.dueLabel,
                item.urgency === 'overdue' && { color: colors.late },
              ]}
            >
              {item.dueLabel}
            </AppText>
          </View>
          <AppText variant="meta" numberOfLines={1}>
            {item.detail}
          </AppText>
          {expanded && item.note ? (
            <Animated.View
              entering={FadeIn.duration(reduced ? 120 : 160)}
              style={styles.expanded}
            >
              <View style={styles.hairline} />
              <AppText variant="body" style={styles.note}>
                {item.note}
              </AppText>
            </Animated.View>
          ) : null}
        </View>
      </PressableScale>

      {expanded ? (
        <View style={styles.actionRow}>
          <PressableScale
            onPress={handleSnooze}
            accessibilityRole="button"
            accessibilityLabel="Odłóż na 7 dni"
            style={styles.action}
          >
            <Clock size={16} strokeWidth={1.75} color={colors.text} />
            <AppText variant="meta" style={styles.actionText}>
              Odłóż na 7 dni
            </AppText>
          </PressableScale>
        </View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  pressArea: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  icon: {
    width: 20,
    paddingTop: 1,
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  title: {
    flex: 1,
  },
  dueLabel: {
    color: colors.textMuted,
    paddingTop: 2,
  },
  expanded: {
    marginTop: 12,
  },
  hairline: {
    height: 1,
    backgroundColor: colors.line,
    marginBottom: 12,
  },
  note: {
    color: colors.textMuted,
  },
  actionRow: {
    paddingHorizontal: 16,
    paddingBottom: 4,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    marginTop: 0,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
  },
  actionText: {
    color: colors.text,
  },
});
