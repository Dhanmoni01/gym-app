import styled from 'styled-components';
import type { AvatarSize } from './Avatar.types';

const sizeMap: Record<AvatarSize, string> = {
  xs: '1.5rem',
  sm: '2rem',
  md: '2.5rem',
  lg: '3.5rem',
  xl: '5rem',
};

const fontSizeMap: Record<AvatarSize, string> = {
  xs: '0.625rem',
  sm: '0.75rem',
  md: '0.875rem',
  lg: '1.125rem',
  xl: '1.5rem',
};

export const AvatarContainer = styled.div<{ $size: AvatarSize }>`
  position: relative;
  width: ${({ $size }) => sizeMap[$size]};
  height: ${({ $size }) => sizeMap[$size]};
  border-radius: ${({ theme }) => theme.radius.avatar};
  flex-shrink: 0;
`;

export const AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
  display: block;
`;

export const AvatarFallback = styled.div<{ $size: AvatarSize }>`
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle};
  color: ${({ theme }) => theme.colors.gmColorTextAccent};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ $size }) => fontSizeMap[$size]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  user-select: none;
  text-transform: uppercase;
`;

export const OnlineIndicator = styled.span`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 25%;
  height: 25%;
  min-width: 8px;
  min-height: 8px;
  background: ${({ theme }) => theme.colors.gmColorStatusSuccessBorder};
  border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
`;
