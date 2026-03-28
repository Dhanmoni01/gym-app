export const backgroundColors = {
  gmColorBackgroundPrimary: '#0F0F0F',
  gmColorBackgroundSecondary: '#1A1A1A',
  gmColorBackgroundTertiary: '#242424',
  gmColorBackgroundElevated: '#2C2C2C',
  gmColorBackgroundOverlay: 'rgba(0, 0, 0, 0.6)',
  gmColorBackgroundCard: '#1E1E1E',
  gmColorBackgroundSidebar: '#141414',
  gmColorBackgroundTopbar: '#181818',
  gmColorBackgroundInput: '#2A2A2A',
  gmColorBackgroundHover: '#303030',
  gmColorBackgroundSelected: '#3A3A3A',
  gmColorBackgroundDisabled: '#1C1C1C',
  gmColorBackgroundAccent: '#FF5722',
  gmColorBackgroundAccentHover: '#E64A19',
  gmColorBackgroundAccentSubtle: 'rgba(255, 87, 34, 0.12)',
} as const;

export type BackgroundColorKey = keyof typeof backgroundColors;
