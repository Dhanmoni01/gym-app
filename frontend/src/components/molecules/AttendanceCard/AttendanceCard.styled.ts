import styled from 'styled-components';

export const CardContainer = styled.div`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderCard};
  border-radius: ${({ theme }) => theme.radius.card};
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const TimeInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
`;

export const TimeLabel = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
`;

export const TimeValue = styled.span`
  font-size: 0.9375rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
`;

export const Duration = styled.span`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  margin-left: auto;
`;
