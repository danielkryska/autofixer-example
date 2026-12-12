import { StyleSheet, View } from 'react-native';

import type { Car } from '../../domain/models';
import { CarIcon } from '../../ui/icons';
import { AppText } from '../../ui/text';
import { colors, layout, radius } from '../../ui/tokens';

interface HeaderProps {
  todayLabel: string;
  car: Car;
}

export function Header({ todayLabel, car }: HeaderProps) {
  return (
    <View style={styles.row}>
      <AppText variant="eyebrow" style={styles.date} numberOfLines={1}>
        {todayLabel}
      </AppText>
      <View style={styles.chip}>
        <CarIcon />
        <AppText variant="meta" style={styles.chipText} numberOfLines={1}>
          {car.make} {car.model} · {car.plate}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: layout.gutter,
    paddingTop: 8,
  },
  date: {
    flexShrink: 1,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 32,
    paddingHorizontal: 12,
    borderRadius: radius.chip,
    backgroundColor: colors.surface,
    flexShrink: 1,
  },
  chipText: {
    color: colors.text,
    flexShrink: 1,
  },
});
