import styled from 'styled-components';

export const CardWrapper = styled.div`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderCard};
  border-radius: ${({ theme }) => theme.radius.card};
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.gmColorBorderFocus};
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;

export const PlanTitle = styled.h4`
  font-size: 1rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  margin: 0;
`;

export const PlanDescription = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const PlanMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const MetaItem = styled.span`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
`;

export const PlanActions = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
`;
