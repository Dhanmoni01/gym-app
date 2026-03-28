import { axiosInstance } from './axiosInstance';
import { API_ENDPOINTS } from '@Constants/apiEndpoints';
import type { ApiResponse, PaginatedResponse } from '@Types/api.types';
import type {
  CreateMemberPayload,
  Member,
  MembersFilters,
  UpdateMemberPayload,
} from '@Types/member.types';

export const membersApi = {
  getAll: (filters?: MembersFilters) =>
    axiosInstance.get<PaginatedResponse<Member>>(API_ENDPOINTS.MEMBERS.BASE, {
      params: filters,
    }),

  getById: (id: string) =>
    axiosInstance.get<ApiResponse<Member>>(API_ENDPOINTS.MEMBERS.BY_ID(id)),

  create: (payload: CreateMemberPayload) =>
    axiosInstance.post<ApiResponse<Member>>(API_ENDPOINTS.MEMBERS.BASE, payload),

  update: ({ id, ...payload }: UpdateMemberPayload) =>
    axiosInstance.put<ApiResponse<Member>>(API_ENDPOINTS.MEMBERS.BY_ID(id), payload),

  delete: (id: string) =>
    axiosInstance.delete<ApiResponse<null>>(API_ENDPOINTS.MEMBERS.BY_ID(id)),

  search: (query: string) =>
    axiosInstance.get<ApiResponse<Member[]>>(API_ENDPOINTS.MEMBERS.SEARCH, {
      params: { q: query },
    }),

  getStats: () =>
    axiosInstance.get<ApiResponse<Record<string, number>>>(API_ENDPOINTS.MEMBERS.STATS),
};
