import type { Ref } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';
import { ChevronUp } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '../../ui/Button';
import { colors } from '../../ui/tokens';

interface BottomCTAProps {
  onPress: () => void;
  ctaRef?: Ref<HostInstance>;
}

export function BottomCTA({ onPress, ctaRef }: BottomCTAProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
      <Button
        label="Zajrzyj do auta"
        accessibilityLabel="Zajrzyj do auta, otwiera panel"
        onPress={onPress}
        ctaRef={ctaRef}
        icon={<ChevronUp size={20} strokeWidth={1.75} color={colors.onBone} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    paddingHorizontal: 20,
    paddingTop: 16,
    backgroundColor: colors.bg,
  },
});
