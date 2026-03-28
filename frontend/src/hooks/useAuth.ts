import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@Store/store';
import { loginThunk, logoutThunk, getMeThunk } from '@Store/auth/actions';
import {
  selectAuthUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
  selectUserRole,
} from '@Store/auth/selectors';
import { clearError } from '@Store/auth/slice';
import type { LoginCredentials } from '@Types/auth.types';

export function useAuth() {
  const dispatch = useAppDispatch();

  const user = useAppSelector(selectAuthUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isLoading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const role = useAppSelector(selectUserRole);

  const login = useCallback(
    (credentials: LoginCredentials) => dispatch(loginThunk(credentials)),
    [dispatch]
  );

  const logout = useCallback(() => dispatch(logoutThunk()), [dispatch]);

  const fetchMe = useCallback(() => dispatch(getMeThunk()), [dispatch]);

  const dismissError = useCallback(() => dispatch(clearError()), [dispatch]);

  return { user, isAuthenticated, isLoading, error, role, login, logout, fetchMe, dismissError };
}
