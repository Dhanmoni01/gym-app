import type { HTMLAttributes, ReactNode } from 'react';

export type ChipVariant = 'filled' | 'outlined' | 'ghost';

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  label: string;
  variant?: ChipVariant;
  onRemove?: () => void;
  icon?: ReactNode;
  active?: boolean;
}
