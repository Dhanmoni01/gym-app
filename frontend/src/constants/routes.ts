export const ROUTES = {
  // Public
  LANDING: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // Protected
  DASHBOARD: '/dashboard',
  MEMBERS: '/members',
  MEMBER_DETAIL: '/members/:id',
  MEMBER_CREATE: '/members/new',
  MEMBER_EDIT: '/members/:id/edit',
  ATTENDANCE: '/attendance',
  PLANS: '/plans',
  PLAN_DETAIL: '/plans/:id',
  PLAN_CREATE: '/plans/new',
  PLAN_EDIT: '/plans/:id/edit',
  AI: '/ai',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

export type RouteKey = keyof typeof ROUTES;
export type RouteValue = (typeof ROUTES)[RouteKey];

/** Helper to build a route with params */
export function buildRoute(route: string, params: Record<string, string>): string {
  return Object.entries(params).reduce(
    (acc, [key, value]) => acc.replace(`:${key}`, value),
    route
  );
}
