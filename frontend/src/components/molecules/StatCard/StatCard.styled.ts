import styled from 'styled-components';

export const CardWrapper = styled.div`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderCard};
  border-radius: ${({ theme }) => theme.radius.card};
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  box-shadow: ${({ theme }) => theme.shadows.card};
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.gmColorBorderStrong};
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CardTitle = styled.p`
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  margin: 0;
`;

export const CardIcon = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle};
  color: ${({ theme }) => theme.colors.gmColorTextAccent};
  border-radius: ${({ theme }) => theme.radius.md};
  font-size: 1.125rem;
`;

export const CardValue = styled.p`
  font-size: 2rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  margin: 0;
  line-height: 1;
`;

export const CardChange = styled.span<{ $positive: boolean }>`
  font-size: 0.8125rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ $positive, theme }) =>
    $positive ? theme.colors.gmColorStatusSuccessText : theme.colors.gmColorStatusDangerText};
`;

export const SkeletonPulse = styled.div`
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.gmColorBackgroundElevated} 25%,
    ${({ theme }) => theme.colors.gmColorBackgroundTertiary} 50%,
    ${({ theme }) => theme.colors.gmColorBackgroundElevated} 75%
  );
  background-size: 200% 100%;
  border-radius: ${({ theme }) => theme.radius.md};
  animation: shimmer 1.5s infinite;

  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
`;
