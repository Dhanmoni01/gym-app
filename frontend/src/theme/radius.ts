export const radius = {
  none: '0',
  sm: '0.25rem',   // 4px
  base: '0.375rem',// 6px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  '2xl': '1.5rem', // 24px
  '3xl': '2rem',   // 32px
  full: '9999px',
  pill: '100px',
  card: '0.75rem',
  button: '0.5rem',
  input: '0.5rem',
  badge: '9999px',
  avatar: '9999px',
  modal: '1rem',
} as const;

export type RadiusTokens = typeof radius;
export type RadiusKey = keyof typeof radius;
