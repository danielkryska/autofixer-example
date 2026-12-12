import { Image, StyleSheet } from 'react-native';

import { imageAlt, insightImage } from '../../data/assets';
import type { ImageKey } from '../../domain/models';
import { radius } from '../../ui/tokens';

export function InsightImage({ imageKey }: { imageKey: ImageKey }) {
  return (
    <Image
      source={insightImage(imageKey)}
      accessible
      accessibilityLabel={imageAlt[imageKey]}
      resizeMode="cover"
      style={styles.image}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: radius.image,
    marginTop: 24,
  },
});
