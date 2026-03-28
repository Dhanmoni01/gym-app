import styled, { keyframes } from 'styled-components';
import type { ModalSize } from './Modal.types';

const fadeIn = keyframes`from { opacity: 0; } to { opacity: 1; }`;
const slideUp = keyframes`from { opacity: 0; transform: translateY(24px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); }`;

const sizeMap: Record<ModalSize, string> = {
  sm: '24rem',
  md: '32rem',
  lg: '48rem',
  xl: '60rem',
  full: '100%',
};

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.colors.gmColorBackgroundOverlay};
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  animation: ${fadeIn} 0.2s ease;
`;

export const ModalPanel = styled.div<{ $size: ModalSize }>`
  background: ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: ${({ theme }) => theme.radius.modal};
  box-shadow: ${({ theme }) => theme.shadows.modal};
  width: 100%;
  max-width: ${({ $size }) => sizeMap[$size]};
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  animation: ${slideUp} 0.25s ease;
  overflow: hidden;
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderDivider};
  flex-shrink: 0;
`;

export const ModalTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  margin: 0;
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  font-size: 1.5rem;
  padding: 0;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover { color: ${({ theme }) => theme.colors.gmColorTextPrimary}; }
`;

export const ModalBody = styled.div`
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 1.25rem 1.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.gmColorBorderDivider};
  flex-shrink: 0;
`;
