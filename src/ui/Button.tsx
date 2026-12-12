import type { ReactNode, Ref } from 'react';
import { StyleSheet, type HostInstance } from 'react-native';

import { PressableScale } from './PressableScale';
import { AppText } from './text';
import { colors, radius } from './tokens';

interface ButtonProps {
  label: string;
  onPress: () => void;
  icon?: ReactNode;
  accessibilityLabel?: string;
  ctaRef?: Ref<HostInstance>;
}

export function Button({
  label,
  onPress,
  icon,
  accessibilityLabel,
  ctaRef,
}: ButtonProps) {
  return (
    <PressableScale
      ref={ctaRef}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={styles.button}
    >
      <AppText variant="button">{label}</AppText>
      {icon}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: radius.chip,
    backgroundColor: colors.bone,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 24,
  },
});
