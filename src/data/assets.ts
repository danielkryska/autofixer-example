import type { ImageSourcePropType } from 'react-native';

import type { ImageKey } from '../domain/models';

const images: Record<ImageKey, ImageSourcePropType> = {
  engine: require('../../assets/insights/engine.jpg'),
  winterRoad: require('../../assets/insights/winter-road.jpg'),
  garage: require('../../assets/insights/garage.jpg'),
};

export const imageAlt: Record<ImageKey, string> = {
  engine: 'Silnik samochodu',
  winterRoad: 'Zimowa droga',
  garage: 'Auto w garażu',
};

export function insightImage(key: ImageKey): ImageSourcePropType {
  return images[key];
}
