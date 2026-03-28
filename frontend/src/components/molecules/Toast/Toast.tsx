import React from 'react';
import {
  DismissButton,
  ToastContainer,
  ToastItem,
  ToastMessage,
} from './Toast.styled';
import type { ToastContainerProps, ToastProps } from './Toast.types';

const variantIcons: Record<string, string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
};

export const Toast: React.FC<ToastProps> = ({ id, message, variant, onDismiss }) => (
  <ToastItem $variant={variant} role="alert" aria-live="polite">
    <span aria-hidden="true">{variantIcons[variant]}</span>
    <ToastMessage>{message}</ToastMessage>
    <DismissButton onClick={() => onDismiss(id)} aria-label="Dismiss notification" type="button">
      ×
    </DismissButton>
  </ToastItem>
);

export const ToastStack: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => (
  <ToastContainer aria-live="polite" aria-atomic="false">
    {toasts.map((toast) => (
      <Toast key={toast.id} {...toast} onDismiss={onDismiss} />
    ))}
  </ToastContainer>
);

export default Toast;
