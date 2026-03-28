import type { RootState } from '../store';

export const selectAttendanceRecords = (state: RootState) => state.attendance.records;
export const selectAttendanceStats = (state: RootState) => state.attendance.stats;
export const selectAttendanceLoading = (state: RootState) => state.attendance.isLoading;
export const selectIsCheckingIn = (state: RootState) => state.attendance.isCheckingIn;
export const selectAttendancePagination = (state: RootState) => state.attendance.pagination;
