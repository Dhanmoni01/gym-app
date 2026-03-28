import { axiosInstance } from './axiosInstance';
import { API_ENDPOINTS } from '@Constants/apiEndpoints';
import type { ApiResponse } from '@Types/api.types';
import type {
  AuthTokens,
  AuthUser,
  ChangePasswordPayload,
  ForgotPasswordPayload,
  LoginCredentials,
  RegisterPayload,
  ResetPasswordPayload,
} from '@Types/auth.types';

export interface LoginResponse {
  user: AuthUser;
  tokens: AuthTokens;
}

export const authApi = {
  login: (credentials: LoginCredentials) =>
    axiosInstance.post<ApiResponse<LoginResponse>>(API_ENDPOINTS.AUTH.LOGIN, credentials),

  register: (payload: RegisterPayload) =>
    axiosInstance.post<ApiResponse<LoginResponse>>(API_ENDPOINTS.AUTH.REGISTER, payload),

  logout: () =>
    axiosInstance.post<ApiResponse<null>>(API_ENDPOINTS.AUTH.LOGOUT),

  getMe: () =>
    axiosInstance.get<ApiResponse<AuthUser>>(API_ENDPOINTS.AUTH.ME),

  forgotPassword: (payload: ForgotPasswordPayload) =>
    axiosInstance.post<ApiResponse<null>>(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, payload),

  resetPassword: (payload: ResetPasswordPayload) =>
    axiosInstance.post<ApiResponse<null>>(API_ENDPOINTS.AUTH.RESET_PASSWORD, payload),

  changePassword: (payload: ChangePasswordPayload) =>
    axiosInstance.put<ApiResponse<null>>(API_ENDPOINTS.AUTH.CHANGE_PASSWORD, payload),
};
