import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '@Api/auth.api';
import { setItem, clearAll, STORAGE_KEYS } from '@Utils/storage';
import type { LoginCredentials } from '@Types/auth.types';

export const loginThunk = createAsyncThunk(
  'auth/login',
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const response = await authApi.login(credentials);
      const { user, tokens } = response.data.data;
      setItem(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
      setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
      setItem(STORAGE_KEYS.USER, user);
      return { user, tokens };
    } catch (error: unknown) {
      const msg = (error as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Login failed. Please try again.';
      return rejectWithValue(msg);
    }
  }
);

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
  try {
    await authApi.logout();
  } finally {
    clearAll();
  }
});

export const getMeThunk = createAsyncThunk(
  'auth/getMe',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authApi.getMe();
      return response.data.data;
    } catch {
      return rejectWithValue('Session expired.');
    }
  }
);
