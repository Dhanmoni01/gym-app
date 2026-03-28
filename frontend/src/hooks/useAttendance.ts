import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@Store/store';
import {
  fetchAttendanceThunk,
  checkInThunk,
  checkOutThunk,
  fetchAttendanceStatsThunk,
} from '@Store/attendance/actions';
import {
  selectAttendanceRecords,
  selectAttendanceStats,
  selectAttendanceLoading,
  selectIsCheckingIn,
} from '@Store/attendance/selectors';
import type { AttendanceFilters, CheckInPayload, CheckOutPayload } from '@Types/attendance.types';

export function useAttendance() {
  const dispatch = useAppDispatch();

  const records = useAppSelector(selectAttendanceRecords);
  const stats = useAppSelector(selectAttendanceStats);
  const isLoading = useAppSelector(selectAttendanceLoading);
  const isCheckingIn = useAppSelector(selectIsCheckingIn);

  const fetchRecords = useCallback(
    (filters?: AttendanceFilters) => dispatch(fetchAttendanceThunk(filters)),
    [dispatch]
  );

  const checkIn = useCallback(
    (payload: CheckInPayload) => dispatch(checkInThunk(payload)),
    [dispatch]
  );

  const checkOut = useCallback(
    (payload: CheckOutPayload) => dispatch(checkOutThunk(payload)),
    [dispatch]
  );

  const fetchStats = useCallback(
    (dateFrom?: string, dateTo?: string) =>
      dispatch(fetchAttendanceStatsThunk({ dateFrom, dateTo })),
    [dispatch]
  );

  return { records, stats, isLoading, isCheckingIn, fetchRecords, checkIn, checkOut, fetchStats };
}
