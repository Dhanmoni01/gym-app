import { useContext } from 'react';
import { ThemeContext } from 'styled-components';
import type { GymFlowTheme } from '@Theme/index';

export function useTheme(): GymFlowTheme {
  const theme = useContext(ThemeContext) as GymFlowTheme;
  if (!theme) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return theme;
}
