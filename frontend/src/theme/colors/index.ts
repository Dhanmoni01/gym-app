export * from './background';
export * from './text';
export * from './border';
export * from './status';

import { backgroundColors } from './background';
import { textColors } from './text';
import { borderColors } from './border';
import { statusColors } from './status';

export const colors = {
  ...backgroundColors,
  ...textColors,
  ...borderColors,
  ...statusColors,
} as const;

export type ColorTokens = typeof colors;
