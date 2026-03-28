import styled, { css } from 'styled-components';
import type { InputSize } from './Input.types';

const sizeMap: Record<InputSize, ReturnType<typeof css>> = {
  sm: css`height: 2rem; font-size: 0.8125rem; padding: 0 0.75rem;`,
  md: css`height: 2.5rem; font-size: 0.9375rem; padding: 0 1rem;`,
  lg: css`height: 3rem; font-size: 1rem; padding: 0 1.125rem;`,
};

export const InputWrapper = styled.div<{ $isFullWidth: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  width: ${({ $isFullWidth }) => ($isFullWidth ? '100%' : 'auto')};
`;

export const InputLabel = styled.label`
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.gmColorTextLabel};
`;

export const InputContainer = styled.div<{ $hasError: boolean; $size: InputSize }>`
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.colors.gmColorBackgroundInput};
  border: 1px solid ${({ theme, $hasError }) =>
    $hasError ? theme.colors.gmColorBorderError : theme.colors.gmColorBorderInput};
  border-radius: ${({ theme }) => theme.radius.input};
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  ${({ $size }) => sizeMap[$size]}
  padding: 0;

  &:focus-within {
    border-color: ${({ theme, $hasError }) =>
      $hasError ? theme.colors.gmColorBorderError : theme.colors.gmColorBorderFocus};
    box-shadow: ${({ theme, $hasError }) =>
      $hasError
        ? `0 0 0 3px ${theme.colors.gmColorStatusDangerBg}`
        : theme.shadows.accent};
  }
`;

export const StyledInput = styled.input<{ $size: InputSize }>`
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: inherit;
  width: 100%;
  ${({ $size }) => sizeMap[$size]}
  padding: 0 0.75rem;

  &::placeholder {
    color: ${({ theme }) => theme.colors.gmColorTextPlaceholder};
  }

  &:disabled {
    color: ${({ theme }) => theme.colors.gmColorTextDisabled};
    cursor: not-allowed;
  }
`;

export const Adornment = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.625rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  flex-shrink: 0;
`;

export const InputHint = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  margin: 0;
`;

export const InputError = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gmColorStatusDangerText};
  margin: 0;
`;
