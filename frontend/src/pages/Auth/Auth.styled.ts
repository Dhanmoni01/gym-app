import styled from 'styled-components';

export const AuthWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.gmColorBackgroundPrimary};
  padding: 1.5rem;
`;

export const AuthCard = styled.div`
  width: 100%;
  max-width: 26rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: ${({ theme }) => theme.radius.modal};
  padding: 2.5rem;
  box-shadow: ${({ theme }) => theme.shadows.modal};
`;

export const AuthLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin-bottom: 2rem;
  justify-content: center;
`;

export const AuthTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  margin: 0 0 0.5rem;
  text-align: center;
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
`;

export const AuthSubtitle = styled.p`
  font-size: 0.9375rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  margin: 0 0 2rem;
  text-align: center;
`;

export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
`;

export const AuthFooter = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  text-align: center;
  margin: 1.5rem 0 0;

  a, span {
    color: ${({ theme }) => theme.colors.gmColorTextAccent};
    cursor: pointer;
    text-decoration: none;
    font-weight: ${({ theme }) => theme.typography.fontWeight.medium};

    &:hover { text-decoration: underline; }
  }
`;

export const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0.5rem 0;

  &::before, &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.colors.gmColorBorderDivider};
  }

  span {
    font-size: 0.8125rem;
    color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  }
`;
