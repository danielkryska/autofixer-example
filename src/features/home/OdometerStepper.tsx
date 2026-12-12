import { Pressable, StyleSheet, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { formatKm } from '../../domain/dates';
import { haptics } from '../../platform/haptics';
import { ODOMETER_STEP_KM } from '../../state/session';
import { AppText } from '../../ui/text';
import { colors } from '../../ui/tokens';

interface OdometerStepperProps {
  value: number;
  onStep: (delta: number) => void;
}

export function OdometerStepper({ value, onStep }: OdometerStepperProps) {
  const step = (delta: number) => {
    haptics.step();
    onStep(delta);
  };

  return (
    <View style={styles.row}>
      <AppText variant="eyebrow">Przebieg</AppText>
      <View style={styles.controls}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Zmniejsz przebieg o 500 kilometrów"
          hitSlop={4}
          onPress={() => step(-ODOMETER_STEP_KM)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Minus size={20} strokeWidth={1.75} color={colors.text} />
        </Pressable>

        <Animated.View
          key={value}
          entering={FadeIn.duration(120)}
          accessible
          accessibilityLabel={`Przebieg: ${formatKm(value)} kilometrów`}
          style={styles.value}
        >
          <AppText variant="figure" maxFontSizeMultiplier={1.2}>
            {formatKm(value)} km
          </AppText>
        </Animated.View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Zwiększ przebieg o 500 kilometrów"
          hitSlop={4}
          onPress={() => step(ODOMETER_STEP_KM)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Plus size={20} strokeWidth={1.75} color={colors.text} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    backgroundColor: colors.raised,
  },
  value: {
    minWidth: 112,
    alignItems: 'center',
  },
});
