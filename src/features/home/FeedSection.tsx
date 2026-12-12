import { StyleSheet, View } from 'react-native';

import type { HomeViewItem } from '../../domain/home-view';
import { CareCard } from './CareCard';
import { AppText } from '../../ui/text';
import { layout } from '../../ui/tokens';

interface FeedSectionProps {
  items: HomeViewItem[];
  allClear: boolean;
  expandedId: string | null;
  onToggle: (id: string) => void;
  onSnooze: (id: string) => void;
}

export function FeedSection({
  items,
  allClear,
  expandedId,
  onToggle,
  onSnooze,
}: FeedSectionProps) {
  return (
    <View style={styles.section}>
      <AppText variant="eyebrow" style={styles.label}>
        Na co zwrócić uwagę
      </AppText>

      {allClear ? (
        <AppText variant="meta" style={styles.clear}>
          Nic pilnego.
        </AppText>
      ) : (
        <View style={styles.list}>
          {items.map((item) => (
            <CareCard
              key={item.id}
              item={item}
              expanded={expandedId === item.id}
              onToggle={() => onToggle(item.id)}
              onSnooze={() => onSnooze(item.id)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: layout.sectionGap,
  },
  label: {
    marginBottom: 12,
  },
  clear: {
    paddingVertical: 4,
  },
  list: {
    gap: layout.cardGap,
  },
});
