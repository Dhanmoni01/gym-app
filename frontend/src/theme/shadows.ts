export const shadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.4)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.5), 0 1px 2px -1px rgba(0, 0, 0, 0.5)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.5)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.6), 0 4px 6px -4px rgba(0, 0, 0, 0.6)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.6), 0 8px 10px -6px rgba(0, 0, 0, 0.6)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.5)',
  accent: '0 0 0 3px rgba(255, 87, 34, 0.25)',
  accentLg: '0 0 20px rgba(255, 87, 34, 0.3)',
  card: '0 4px 24px rgba(0, 0, 0, 0.4)',
  modal: '0 20px 60px rgba(0, 0, 0, 0.7)',
  glow: '0 0 15px rgba(255, 87, 34, 0.4)',
} as const;

export type ShadowTokens = typeof shadows;
export type ShadowKey = keyof typeof shadows;
