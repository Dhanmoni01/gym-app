import styled from 'styled-components';

export const SearchWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 28rem;
`;

export const SearchIcon = styled.span`
  position: absolute;
  left: 0.875rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: 1rem;
`;

export const StyledSearchInput = styled.input`
  width: 100%;
  height: 2.5rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundInput};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderInput};
  border-radius: ${({ theme }) => theme.radius.pill};
  padding: 0 2.5rem 0 2.75rem;
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: 0.9375rem;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.gmColorTextPlaceholder};
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.gmColorBorderFocus};
    box-shadow: ${({ theme }) => theme.shadows.accent};
  }
`;

export const ClearButton = styled.button`
  position: absolute;
  right: 0.875rem;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  font-size: 1rem;

  &:hover { color: ${({ theme }) => theme.colors.gmColorTextSecondary}; }
`;
