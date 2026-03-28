export const borderColors = {
  gmColorBorderDefault: '#2E2E2E',
  gmColorBorderSubtle: '#222222',
  gmColorBorderStrong: '#404040',
  gmColorBorderFocus: '#FF5722',
  gmColorBorderAccent: '#FF5722',
  gmColorBorderError: '#F44336',
  gmColorBorderSuccess: '#4CAF50',
  gmColorBorderWarning: '#FF9800',
  gmColorBorderDisabled: '#1E1E1E',
  gmColorBorderInput: '#363636',
  gmColorBorderCard: '#252525',
  gmColorBorderDivider: '#1F1F1F',
} as const;

export type BorderColorKey = keyof typeof borderColors;
