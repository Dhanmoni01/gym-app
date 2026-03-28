import styled from 'styled-components';

export const CardContainer = styled.div`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderCard};
  border-radius: ${({ theme }) => theme.radius.card};
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: ${({ theme }) => theme.shadows.sm};
  transition: border-color 0.2s ease, transform 0.2s ease;
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.gmColorBorderStrong};
    transform: translateY(-1px);
  }
`;

export const MemberInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const MemberName = styled.h4`
  font-size: 0.9375rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  margin: 0 0 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const MemberMeta = styled.p`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  margin: 0;
`;

export const CardActions = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
`;
