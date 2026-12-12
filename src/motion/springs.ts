import type { WithSpringConfig } from 'react-native-reanimated';

export const springs = {
  sheet: {
    damping: 22,
    stiffness: 220,
    mass: 1,
  },
  ring: {
    damping: 18,
    stiffness: 90,
    mass: 1,
  },
} satisfies Record<string, WithSpringConfig>;

export const durations = {
  press: 120,
  crossfade: 120,
  cardRemoval: 180,
  cardLayout: 220,
  chart: 90,
  stagger: 320,
  staggerStep: 60,
  reducedFade: 120,
} as const;
