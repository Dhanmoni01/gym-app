import styled, { keyframes } from 'styled-components';
import type { SpinnerSize } from './Spinner.types';

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const sizeMap: Record<SpinnerSize, string> = {
  xs: '0.75rem',
  sm: '1rem',
  md: '1.5rem',
  lg: '2rem',
  xl: '3rem',
};

const borderMap: Record<SpinnerSize, string> = {
  xs: '2px',
  sm: '2px',
  md: '3px',
  lg: '3px',
  xl: '4px',
};

export const SpinnerRing = styled.span<{ $size: SpinnerSize; $color?: string }>`
  display: inline-block;
  width: ${({ $size }) => sizeMap[$size]};
  height: ${({ $size }) => sizeMap[$size]};
  border: ${({ $size }) => borderMap[$size]} solid
    ${({ $color, theme }) =>
      $color ? `${$color}33` : `${theme.colors.gmColorBackgroundAccent}33`};
  border-top-color: ${({ $color, theme }) =>
    $color ?? theme.colors.gmColorBackgroundAccent};
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
  flex-shrink: 0;
`;
