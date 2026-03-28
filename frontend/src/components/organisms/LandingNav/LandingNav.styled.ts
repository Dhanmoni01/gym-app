import styled from 'styled-components';

export const NavContainer = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  height: 4.5rem;
  background: rgba(15, 15, 15, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderSubtle};
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const NavBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  cursor: default;
`;

export const BrandIcon = styled.span`
  font-size: 1.5rem;
`;

export const BrandName = styled.span`
  font-size: 1.25rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
`;

export const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  font-size: 0.9375rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  text-decoration: none;
  cursor: pointer;
  transition: color 0.15s ease;

  &:hover { color: ${({ theme }) => theme.colors.gmColorTextPrimary}; }
`;

export const NavCTA = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;
