import React, { Suspense, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import styled from 'styled-components';
import { Spinner } from '@Components/atoms/Spinner';
import { Sidebar } from '@Components/organisms/Sidebar';
import { useAuth } from '@Hooks/useAuth';
import ProtectedRoute from './ProtectedRoute';
import { publicRoutes, protectedRoutes } from './routes.config';

const SuspenseFallback = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.gmColorBackgroundPrimary};
`;

const AppLayout = styled.div<{ $sidebarWidth: string }>`
  margin-left: ${({ $sidebarWidth }) => $sidebarWidth};
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.gmColorBackgroundPrimary};
  transition: margin-left 0.25s ease;
`;

const AppRouter: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const sidebarWidth = sidebarCollapsed ? '4.5rem' : '15rem';

  return (
    <BrowserRouter>
      {isAuthenticated && (
        <Sidebar
          isCollapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((prev) => !prev)}
        />
      )}
      <AppLayout $sidebarWidth={isAuthenticated ? sidebarWidth : '0'}>
        <Suspense
          fallback={
            <SuspenseFallback>
              <Spinner size="xl" />
            </SuspenseFallback>
          }
        >
          <Routes>
            {/* Public routes */}
            {publicRoutes.map(({ path, component: Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}

            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>
              {protectedRoutes.map(({ path, component: Component }) => (
                <Route key={path} path={path} element={<Component />} />
              ))}
            </Route>
          </Routes>
        </Suspense>
      </AppLayout>
    </BrowserRouter>
  );
};

export default AppRouter;
