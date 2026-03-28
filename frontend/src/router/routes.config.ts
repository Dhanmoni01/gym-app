import { lazy } from 'react';
import { ROUTES } from '@Constants/routes';

export interface RouteConfig {
  path: string;
  component: ReturnType<typeof lazy>;
  protected: boolean;
  exact?: boolean;
}

// Lazy-loaded pages for code splitting
const Landing = lazy(() => import('@Pages/Landing/Landing'));
const Login = lazy(() => import('@Pages/Auth/Login'));
const Register = lazy(() => import('@Pages/Auth/Register'));
const Dashboard = lazy(() => import('@Pages/Dashboard/Dashboard'));
const Members = lazy(() => import('@Pages/Members/Members'));
const Attendance = lazy(() => import('@Pages/Attendance/Attendance'));
const Plans = lazy(() => import('@Pages/Plans/Plans'));
const AI = lazy(() => import('@Pages/AI/AI'));

export const publicRoutes: RouteConfig[] = [
  { path: ROUTES.LANDING, component: Landing, protected: false },
  { path: ROUTES.LOGIN, component: Login, protected: false },
  { path: ROUTES.REGISTER, component: Register, protected: false },
];

export const protectedRoutes: RouteConfig[] = [
  { path: ROUTES.DASHBOARD, component: Dashboard, protected: true },
  { path: ROUTES.MEMBERS, component: Members, protected: true },
  { path: ROUTES.ATTENDANCE, component: Attendance, protected: true },
  { path: ROUTES.PLANS, component: Plans, protected: true },
  { path: ROUTES.AI, component: AI, protected: true },
];
