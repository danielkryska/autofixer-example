import type { TextStyle } from 'react-native';

/** Every colour in the app. Components never use hex literals. */
export const colors = {
  bg: '#0B0D0F',
  surface: '#141719',
  raised: '#1B1F23',
  line: '#262B30',
  chartBar: '#2E343A',
  scrim: 'rgba(0,0,0,0.5)',
  text: '#F2F3F1',
  textMuted: '#A7ADB2',
  textFaint: '#7A828A',
  bone: '#EDEEE9',
  onBone: '#101214',
  calm: '#7FD1A2',
  soon: '#F2B65A',
  late: '#F06A5A',
} as const;

export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

export const layout = {
  gutter: 20,
  sectionGap: 28,
  cardGap: 12,
} as const;

export const radius = {
  card: 20,
  sheet: 28,
  image: 16,
  chip: 999,
} as const;

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  mono: 'IBMPlexMono_500Medium',
} as const;

export const type = {
  score: {
    fontFamily: fonts.mono,
    fontSize: 38,
    lineHeight: 40,
    letterSpacing: -0.76,
    color: colors.text,
  },
  h2: {
    fontFamily: fonts.semiBold,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.2,
    color: colors.text,
  },
  h3: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    lineHeight: 21,
    color: colors.text,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
  meta: {
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textMuted,
  },
  figure: {
    fontFamily: fonts.mono,
    fontSize: 13,
    lineHeight: 18,
    color: colors.text,
  },
  eyebrow: {
    fontFamily: fonts.semiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.9,
    textTransform: 'uppercase',
    color: colors.textFaint,
  },
  button: {
    fontFamily: fonts.semiBold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.onBone,
  },
} satisfies Record<string, TextStyle>;

export type TypeVariant = keyof typeof type;

/** Status colour used only on the ring arc, the status dot and the overdue due label. */
export function statusColor(state: 'calm' | 'soon' | 'overdue'): string {
  switch (state) {
    case 'calm':
      return colors.calm;
    case 'soon':
      return colors.soon;
    case 'overdue':
      return colors.late;
  }
}
