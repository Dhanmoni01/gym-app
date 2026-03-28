import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;
  }

  body {
    font-family: ${({ theme }) => theme.typography.fontFamily.primary};
    background: ${({ theme }) => theme.colors.gmColorBackgroundPrimary};
    color: ${({ theme }) => theme.colors.gmColorTextPrimary};
    line-height: ${({ theme }) => theme.typography.lineHeight.normal};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    min-height: 100vh;
  }

  #root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  a {
    color: ${({ theme }) => theme.colors.gmColorTextLink};
    text-decoration: none;

    &:hover {
      color: ${({ theme }) => theme.colors.gmColorTextLinkHover};
    }
  }

  button {
    font-family: inherit;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.gmColorBorderStrong};
    border-radius: 3px;

    &:hover {
      background: ${({ theme }) => theme.colors.gmColorTextTertiary};
    }
  }

  /* Focus visible ring */
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.gmColorBorderFocus};
    outline-offset: 2px;
    border-radius: 4px;
  }

  /* Remove default focus for non-keyboard interactions */
  :focus:not(:focus-visible) {
    outline: none;
  }
`;
