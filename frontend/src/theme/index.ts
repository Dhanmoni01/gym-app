export { colors } from './colors';
export * from './colors';
export { typography } from './typography';
export { spacing } from './spacing';
export { shadows } from './shadows';
export { radius } from './radius';
export { breakpoints, media } from './breakpoints';

import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { shadows } from './shadows';
import { radius } from './radius';
import { breakpoints, media } from './breakpoints';

export const gymFlowTheme = {
  colors,
  typography,
  spacing,
  shadows,
  radius,
  breakpoints,
  media,
} as const;

export type GymFlowTheme = typeof gymFlowTheme;

declare module 'styled-components' {
  export interface DefaultTheme extends GymFlowTheme {}
}
