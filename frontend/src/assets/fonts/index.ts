/**
 * Font configuration for GymFlow.
 * If self-hosting fonts, import them here. Otherwise, load via index.html <link>.
 *
 * Usage: import '@Assets/fonts'; in main.tsx
 */

export const FONT_FAMILIES = {
  primary: 'Inter',
  display: 'Poppins',
  mono: 'JetBrains Mono',
} as const;

// Google Fonts URL (add to index.html <head>):
export const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@600;700;800;900&display=swap';
