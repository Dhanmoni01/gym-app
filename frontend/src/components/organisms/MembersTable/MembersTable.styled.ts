import styled from 'styled-components';

export const TableWrapper = styled.div`
  width: 100%;
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderCard};
  border-radius: ${({ theme }) => theme.radius.card};
  overflow: hidden;
`;

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Thead = styled.thead`
  background: ${({ theme }) => theme.colors.gmColorBackgroundElevated};
`;

export const Th = styled.th`
  padding: 0.875rem 1.25rem;
  text-align: left;
  font-size: 0.8125rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextLabel};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderDivider};
  white-space: nowrap;
`;

export const Td = styled.td`
  padding: 1rem 1.25rem;
  font-size: 0.9375rem;
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderDivider};
  vertical-align: middle;
`;

export const Tr = styled.tr`
  transition: background 0.15s ease;

  &:hover td {
    background: ${({ theme }) => theme.colors.gmColorBackgroundHover};
  }

  &:last-child td {
    border-bottom: none;
  }
`;

export const MemberCell = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const MemberNameText = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;

export const MemberEmailText = styled.span`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
`;

export const ActionsCell = styled.div`
  display: flex;
  gap: 0.5rem;
`;

export const EmptyRow = styled.tr`
  td {
    text-align: center;
    padding: 3rem;
    color: ${({ theme }) => theme.colors.gmColorTextTertiary};
    font-size: 0.9375rem;
  }
`;
