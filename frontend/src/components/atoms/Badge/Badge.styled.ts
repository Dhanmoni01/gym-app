import styled, { css } from 'styled-components';
import type { BadgeSize, BadgeVariant } from './Badge.types';

const variantStyles: Record<BadgeVariant, ReturnType<typeof css>> = {
  success: css`
    background: ${({ theme }) => theme.colors.gmColorStatusSuccessBg};
    color: ${({ theme }) => theme.colors.gmColorStatusSuccessText};
    border: 1px solid ${({ theme }) => theme.colors.gmColorStatusSuccessBorder};
  `,
  warning: css`
    background: ${({ theme }) => theme.colors.gmColorStatusWarningBg};
    color: ${({ theme }) => theme.colors.gmColorStatusWarningText};
    border: 1px solid ${({ theme }) => theme.colors.gmColorStatusWarningBorder};
  `,
  danger: css`
    background: ${({ theme }) => theme.colors.gmColorStatusDangerBg};
    color: ${({ theme }) => theme.colors.gmColorStatusDangerText};
    border: 1px solid ${({ theme }) => theme.colors.gmColorStatusDangerBorder};
  `,
  info: css`
    background: ${({ theme }) => theme.colors.gmColorStatusInfoBg};
    color: ${({ theme }) => theme.colors.gmColorStatusInfoText};
    border: 1px solid ${({ theme }) => theme.colors.gmColorStatusInfoBorder};
  `,
  neutral: css`
    background: ${({ theme }) => theme.colors.gmColorStatusNeutralBg};
    color: ${({ theme }) => theme.colors.gmColorStatusNeutralText};
    border: 1px solid ${({ theme }) => theme.colors.gmColorStatusNeutralBorder};
  `,
  accent: css`
    background: ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle};
    color: ${({ theme }) => theme.colors.gmColorTextAccent};
    border: 1px solid ${({ theme }) => theme.colors.gmColorBorderAccent};
  `,
};

const sizeStyles: Record<BadgeSize, ReturnType<typeof css>> = {
  sm: css`font-size: 0.6875rem; padding: 0.125rem 0.5rem;`,
  md: css`font-size: 0.75rem; padding: 0.25rem 0.625rem;`,
};

export const StyledBadge = styled.span<{ $variant: BadgeVariant; $size: BadgeSize }>`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  border-radius: ${({ theme }) => theme.radius.badge};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  white-space: nowrap;
  ${({ $variant }) => variantStyles[$variant]}
  ${({ $size }) => sizeStyles[$size]}
`;

export const BadgeDot = styled.span<{ $variant: BadgeVariant }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex-shrink: 0;
`;
