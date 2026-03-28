import type { AttendanceRecord, AttendanceStats } from '@Types/attendance.types';

export interface AttendanceState {
  records: AttendanceRecord[];
  stats: AttendanceStats | null;
  isLoading: boolean;
  isCheckingIn: boolean;
  error: string | null;
  pagination: { page: number; limit: number; total: number; totalPages: number };
}
