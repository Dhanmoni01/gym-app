import type { RootState } from '../store';

export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectAuthLoading = (state: RootState) => state.auth.isLoading;
export const selectAuthError = (state: RootState) => state.auth.error;
export const selectAuthTokens = (state: RootState) => state.auth.tokens;
export const selectUserRole = (state: RootState) => state.auth.user?.role;
