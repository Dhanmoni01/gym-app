import styled, { css } from 'styled-components';

export const SidebarContainer = styled.aside<{ $collapsed: boolean }>`
  width: ${({ $collapsed }) => ($collapsed ? '4.5rem' : '15rem')};
  background: ${({ theme }) => theme.colors.gmColorBackgroundSidebar};
  border-right: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  height: 100vh;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
  transition: width 0.25s ease;
  overflow: hidden;
`;

export const SidebarLogo = styled.div<{ $collapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: ${({ $collapsed }) => ($collapsed ? '1.25rem' : '1.25rem 1.25rem')};
  height: 4rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderDivider};
  flex-shrink: 0;
`;

export const LogoIcon = styled.div`
  width: 2rem;
  height: 2rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
  border-radius: ${({ theme }) => theme.radius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.125rem;
  flex-shrink: 0;
  box-shadow: ${({ theme }) => theme.shadows.glow};
`;

export const LogoText = styled.span`
  font-size: 1.125rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  white-space: nowrap;
`;

export const NavList = styled.nav`
  flex: 1;
  padding: 1rem 0.625rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  overflow-y: auto;
`;

export const NavItem = styled.a<{ $active: boolean; $collapsed: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: ${({ $collapsed }) => ($collapsed ? '0.75rem' : '0.625rem 0.875rem')};
  border-radius: ${({ theme }) => theme.radius.md};
  text-decoration: none;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
  justify-content: ${({ $collapsed }) => ($collapsed ? 'center' : 'flex-start')};

  ${({ $active, theme }) =>
    $active
      ? css`
          background: ${theme.colors.gmColorBackgroundAccentSubtle};
          color: ${theme.colors.gmColorTextAccent};
          border: 1px solid ${theme.colors.gmColorBorderAccent};
        `
      : css`
          background: transparent;
          color: ${theme.colors.gmColorTextSecondary};
          border: 1px solid transparent;

          &:hover {
            background: ${theme.colors.gmColorBackgroundHover};
            color: ${theme.colors.gmColorTextPrimary};
          }
        `}
`;

export const NavLabel = styled.span`
  font-size: 0.9375rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;

export const NavIcon = styled.span`
  font-size: 1.125rem;
  flex-shrink: 0;
  width: 1.25rem;
  text-align: center;
`;

export const CollapseButton = styled.button`
  margin: 0.625rem;
  padding: 0.5rem;
  background: none;
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: ${({ theme }) => theme.radius.md};
  cursor: pointer;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.gmColorBackgroundHover};
    color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  }
`;
