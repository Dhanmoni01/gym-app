import styled from 'styled-components';
import type { IconSize } from './Icon.types';

const sizeMap: Record<IconSize, string> = {
  xs: '0.75rem',
  sm: '1rem',
  md: '1.25rem',
  lg: '1.5rem',
  xl: '2rem',
};

export const StyledIcon = styled.span<{ $size: IconSize; $color?: string }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ $size }) => sizeMap[$size]};
  color: ${({ $color, theme }) => $color ?? theme.colors.gmColorTextSecondary};
  line-height: 1;
  flex-shrink: 0;

  svg {
    width: ${({ $size }) => sizeMap[$size]};
    height: ${({ $size }) => sizeMap[$size]};
    fill: currentColor;
  }
`;
