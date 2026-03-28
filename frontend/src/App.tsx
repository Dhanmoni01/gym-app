import React from 'react';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { GlobalStyles } from './GlobalStyles';
import { gymFlowTheme } from '@Theme/index';
import { store } from '@Store/store';
import AppRouter from '@Router/AppRouter';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ThemeProvider theme={gymFlowTheme}>
        <GlobalStyles />
        <AppRouter />
      </ThemeProvider>
    </Provider>
  );
};

export default App;
