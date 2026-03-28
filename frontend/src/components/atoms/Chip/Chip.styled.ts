import styled, { css } from 'styled-components';
import type { ChipVariant } from './Chip.types';

const variantStyles: Record<ChipVariant, ReturnType<typeof css>> = {
  filled: css`
    background: ${({ theme }) => theme.colors.gmColorBackgroundElevated};
    color: ${({ theme }) => theme.colors.gmColorTextPrimary};
    border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  `,
  outlined: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.gmColorTextSecondary};
    border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.gmColorTextTertiary};
    border: 1px solid transparent;
  `,
};

export const StyledChip = styled.span<{ $variant: ChipVariant; $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.75rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  font-size: 0.8125rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  transition: all 0.15s ease;
  cursor: default;
  user-select: none;

  ${({ $variant }) => variantStyles[$variant]}

  ${({ $active, theme }) =>
    $active &&
    css`
      background: ${theme.colors.gmColorBackgroundAccentSubtle};
      color: ${theme.colors.gmColorTextAccent};
      border-color: ${theme.colors.gmColorBorderAccent};
    `}
`;

export const ChipRemoveButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  color: inherit;
  opacity: 0.6;
  font-size: 0.875rem;
  line-height: 1;
  margin-left: 0.125rem;

  &:hover { opacity: 1; }
`;
