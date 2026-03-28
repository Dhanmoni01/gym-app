import styled, { css } from 'styled-components';
import type { ButtonSize, ButtonVariant } from './Button.types';

const sizeStyles: Record<ButtonSize, ReturnType<typeof css>> = {
  xs: css`padding: 0.25rem 0.625rem; font-size: 0.75rem;`,
  sm: css`padding: 0.375rem 0.875rem; font-size: 0.8125rem;`,
  md: css`padding: 0.5rem 1.25rem; font-size: 0.9375rem;`,
  lg: css`padding: 0.75rem 1.75rem; font-size: 1rem;`,
};

const variantStyles: Record<ButtonVariant, ReturnType<typeof css>> = {
  primary: css`
    background: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
    color: #fff;
    border: 1px solid transparent;
    &:hover:not(:disabled) { background: ${({ theme }) => theme.colors.gmColorBackgroundAccentHover}; }
    &:focus-visible { box-shadow: ${({ theme }) => theme.shadows.accent}; }
  `,
  secondary: css`
    background: ${({ theme }) => theme.colors.gmColorBackgroundElevated};
    color: ${({ theme }) => theme.colors.gmColorTextPrimary};
    border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
    &:hover:not(:disabled) { background: ${({ theme }) => theme.colors.gmColorBackgroundHover}; }
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.gmColorTextSecondary};
    border: 1px solid transparent;
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.gmColorBackgroundHover};
      color: ${({ theme }) => theme.colors.gmColorTextPrimary};
    }
  `,
  danger: css`
    background: ${({ theme }) => theme.colors.gmColorStatusDangerBg};
    color: ${({ theme }) => theme.colors.gmColorStatusDangerText};
    border: 1px solid ${({ theme }) => theme.colors.gmColorStatusDangerBorder};
    &:hover:not(:disabled) { background: ${({ theme }) => theme.colors.gmColorStatusDangerBorder}; color: #fff; }
  `,
  outline: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.gmColorTextAccent};
    border: 1px solid ${({ theme }) => theme.colors.gmColorBorderAccent};
    &:hover:not(:disabled) { background: ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle}; }
  `,
};

export const StyledButton = styled.button<{
  $variant: ButtonVariant;
  $size: ButtonSize;
  $isFullWidth: boolean;
  $isLoading: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  border-radius: ${({ theme }) => theme.radius.button};
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
  user-select: none;
  outline: none;
  width: ${({ $isFullWidth }) => ($isFullWidth ? '100%' : 'auto')};
  opacity: ${({ $isLoading }) => ($isLoading ? 0.7 : 1)};
  cursor: ${({ $isLoading, disabled }) => ($isLoading || disabled ? 'not-allowed' : 'pointer')};

  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const ButtonSpinner = styled.span`
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  flex-shrink: 0;

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;
