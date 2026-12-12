import type { Ref } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';

import type { ResolvedInsight } from '../../domain/insights';
import { AppText } from '../../ui/text';
import { colors, radius } from '../../ui/tokens';

interface InsightBlockProps {
  insight: ResolvedInsight;
  titleRef?: Ref<HostInstance>;
}

export function InsightBlock({ insight, titleRef }: InsightBlockProps) {
  return (
    <View>
      <View style={styles.tag}>
        <AppText variant="eyebrow" style={styles.tagText}>
          {insight.eyebrow}
        </AppText>
      </View>
      <AppText
        ref={titleRef}
        variant="h2"
        style={styles.title}
        maxFontSizeMultiplier={1.4}
        accessibilityRole="header"
      >
        {insight.title}
      </AppText>
      <AppText variant="body" style={styles.body} maxFontSizeMultiplier={1.4}>
        {insight.body}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.chip,
    backgroundColor: colors.bg,
  },
  tagText: {
    color: colors.textMuted,
  },
  title: {
    marginTop: 14,
  },
  body: {
    marginTop: 8,
    color: colors.textMuted,
  },
});
