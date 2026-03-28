/**
 * Central image registry for GymFlow.
 * Import all images here and re-export with semantic names
 * to prevent scattered relative imports across the codebase.
 *
 * Usage: import { logoImage } from '@Assets/images';
 */

// Example:
// import logoPng from './logo.png';
// export const logoImage = logoPng;

export const placeholderAvatar = 'https://api.dicebear.com/7.x/initials/svg';

export const imageRegistry = {} as const;
