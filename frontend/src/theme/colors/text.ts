export const textColors = {
  gmColorTextPrimary: '#F5F5F5',
  gmColorTextSecondary: '#A0A0A0',
  gmColorTextTertiary: '#6B6B6B',
  gmColorTextDisabled: '#4A4A4A',
  gmColorTextInverse: '#0F0F0F',
  gmColorTextAccent: '#FF5722',
  gmColorTextAccentHover: '#FF7043',
  gmColorTextLink: '#FF5722',
  gmColorTextLinkHover: '#FF7043',
  gmColorTextPlaceholder: '#5C5C5C',
  gmColorTextHeading: '#FFFFFF',
  gmColorTextSubheading: '#CCCCCC',
  gmColorTextLabel: '#8A8A8A',
} as const;

export type TextColorKey = keyof typeof textColors;
