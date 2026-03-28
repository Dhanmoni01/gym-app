export const breakpoints = {
  xs: '320px',
  sm: '576px',
  md: '768px',
  lg: '992px',
  xl: '1200px',
  '2xl': '1440px',
  '3xl': '1920px',
} as const;

export const media = {
  xs: `@media (min-width: 320px)`,
  sm: `@media (min-width: 576px)`,
  md: `@media (min-width: 768px)`,
  lg: `@media (min-width: 992px)`,
  xl: `@media (min-width: 1200px)`,
  '2xl': `@media (min-width: 1440px)`,
  '3xl': `@media (min-width: 1920px)`,
  // Mobile first helpers
  mobile: `@media (max-width: 767px)`,
  tablet: `@media (min-width: 768px) and (max-width: 991px)`,
  desktop: `@media (min-width: 992px)`,
} as const;

export type BreakpointTokens = typeof breakpoints;
export type BreakpointKey = keyof typeof breakpoints;
