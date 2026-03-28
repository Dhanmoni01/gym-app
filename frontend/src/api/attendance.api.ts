import { axiosInstance } from './axiosInstance';
import { API_ENDPOINTS } from '@Constants/apiEndpoints';
import type { ApiResponse, PaginatedResponse } from '@Types/api.types';
import type {
  AttendanceFilters,
  AttendanceRecord,
  AttendanceStats,
  CheckInPayload,
  CheckOutPayload,
} from '@Types/attendance.types';

export const attendanceApi = {
  getAll: (filters?: AttendanceFilters) =>
    axiosInstance.get<PaginatedResponse<AttendanceRecord>>(API_ENDPOINTS.ATTENDANCE.BASE, {
      params: filters,
    }),

  getByMember: (memberId: string, filters?: AttendanceFilters) =>
    axiosInstance.get<PaginatedResponse<AttendanceRecord>>(
      API_ENDPOINTS.ATTENDANCE.MEMBER(memberId),
      { params: filters }
    ),

  checkIn: (payload: CheckInPayload) =>
    axiosInstance.post<ApiResponse<AttendanceRecord>>(
      API_ENDPOINTS.ATTENDANCE.CHECK_IN,
      payload
    ),

  checkOut: (payload: CheckOutPayload) =>
    axiosInstance.put<ApiResponse<AttendanceRecord>>(
      API_ENDPOINTS.ATTENDANCE.CHECK_OUT,
      payload
    ),

  getStats: (dateFrom?: string, dateTo?: string) =>
    axiosInstance.get<ApiResponse<AttendanceStats>>(API_ENDPOINTS.ATTENDANCE.STATS, {
      params: { dateFrom, dateTo },
    }),
};
