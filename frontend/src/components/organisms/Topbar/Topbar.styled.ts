import styled from 'styled-components';

export const TopbarContainer = styled.header<{ $sidebarWidth: string }>`
  position: fixed;
  top: 0;
  left: ${({ $sidebarWidth }) => $sidebarWidth};
  right: 0;
  height: 4rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundTopbar};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  z-index: 99;
  transition: left 0.25s ease;
`;

export const TopbarLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const PageTitle = styled.h1`
  font-size: 1.125rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  margin: 0;
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
`;

export const TopbarRight = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const NotifButton = styled.button`
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  font-size: 1.25rem;
  padding: 0.375rem;
  border-radius: ${({ theme }) => theme.radius.md};
  display: flex;
  align-items: center;

  &:hover { background: ${({ theme }) => theme.colors.gmColorBackgroundHover}; }
`;

export const NotifDot = styled.span`
  position: absolute;
  top: 0.125rem;
  right: 0.125rem;
  width: 8px;
  height: 8px;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
  border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.colors.gmColorBackgroundTopbar};
`;

export const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
`;

export const TopbarSubtitle = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  margin: 0;
`;

export const TopbarSearch = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 0.375rem 0.75rem;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.gmColorBorderAccent};
  }
`;

export const TopbarSearchInput = styled.input`
  background: none;
  border: none;
  outline: none;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  width: 200px;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};

  &::placeholder { color: ${({ theme }) => theme.colors.gmColorTextTertiary}; }
`;

export const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  font-size: 1.125rem;
  padding: 0.375rem;
  border-radius: ${({ theme }) => theme.radius.md};
  display: flex;
  align-items: center;

  &:hover { background: ${({ theme }) => theme.colors.gmColorBackgroundHover}; }
`;
