import type { ReactNode } from 'react';

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: ReactNode;
  isLoading?: boolean;
}
