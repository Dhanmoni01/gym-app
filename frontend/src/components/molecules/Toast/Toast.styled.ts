import styled, { css, keyframes } from 'styled-components';
import type { ToastVariant } from '@Hooks/useToast';

const slideIn = keyframes`
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const variantStyles: Record<ToastVariant, ReturnType<typeof css>> = {
  success: css`
    border-left: 4px solid ${({ theme }) => theme.colors.gmColorStatusSuccessBorder};
    background: ${({ theme }) => theme.colors.gmColorBackgroundElevated};
  `,
  error: css`
    border-left: 4px solid ${({ theme }) => theme.colors.gmColorStatusDangerBorder};
    background: ${({ theme }) => theme.colors.gmColorBackgroundElevated};
  `,
  warning: css`
    border-left: 4px solid ${({ theme }) => theme.colors.gmColorStatusWarningBorder};
    background: ${({ theme }) => theme.colors.gmColorBackgroundElevated};
  `,
  info: css`
    border-left: 4px solid ${({ theme }) => theme.colors.gmColorStatusInfoBorder};
    background: ${({ theme }) => theme.colors.gmColorBackgroundElevated};
  `,
};

export const ToastContainer = styled.div`
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  z-index: 9999;
  pointer-events: none;
`;

export const ToastItem = styled.div<{ $variant: ToastVariant }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  min-width: 18rem;
  max-width: 26rem;
  pointer-events: all;
  animation: ${slideIn} 0.25s ease-out;

  ${({ $variant }) => variantStyles[$variant]}
`;

export const ToastMessage = styled.p`
  flex: 1;
  font-size: 0.9375rem;
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  margin: 0;
  line-height: 1.4;
`;

export const DismissButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  font-size: 1.125rem;
  padding: 0;
  line-height: 1;
  flex-shrink: 0;

  &:hover { color: ${({ theme }) => theme.colors.gmColorTextPrimary}; }
`;
