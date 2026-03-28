import { axiosInstance } from './axiosInstance';
import { API_ENDPOINTS } from '@Constants/apiEndpoints';
import type { ApiResponse, PaginatedResponse } from '@Types/api.types';
import type { AssignPlanPayload, CreatePlanPayload, WorkoutPlan } from '@Types/plan.types';

export const plansApi = {
  getAll: (params?: { page?: number; limit?: number; category?: string }) =>
    axiosInstance.get<PaginatedResponse<WorkoutPlan>>(API_ENDPOINTS.PLANS.BASE, { params }),

  getById: (id: string) =>
    axiosInstance.get<ApiResponse<WorkoutPlan>>(API_ENDPOINTS.PLANS.BY_ID(id)),

  create: (payload: CreatePlanPayload) =>
    axiosInstance.post<ApiResponse<WorkoutPlan>>(API_ENDPOINTS.PLANS.BASE, payload),

  update: (id: string, payload: Partial<CreatePlanPayload>) =>
    axiosInstance.put<ApiResponse<WorkoutPlan>>(API_ENDPOINTS.PLANS.BY_ID(id), payload),

  delete: (id: string) =>
    axiosInstance.delete<ApiResponse<null>>(API_ENDPOINTS.PLANS.BY_ID(id)),

  assign: (payload: AssignPlanPayload) =>
    axiosInstance.post<ApiResponse<null>>(API_ENDPOINTS.PLANS.ASSIGN, payload),

  getTemplates: () =>
    axiosInstance.get<ApiResponse<WorkoutPlan[]>>(API_ENDPOINTS.PLANS.TEMPLATES),
};
