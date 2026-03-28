import { createAsyncThunk } from '@reduxjs/toolkit';
import { attendanceApi } from '@Api/attendance.api';
import type { AttendanceFilters, CheckInPayload, CheckOutPayload } from '@Types/attendance.types';

export const fetchAttendanceThunk = createAsyncThunk(
  'attendance/fetchAll',
  async (filters: AttendanceFilters | undefined, { rejectWithValue }) => {
    try {
      const response = await attendanceApi.getAll(filters);
      return response.data;
    } catch {
      return rejectWithValue('Failed to fetch attendance records.');
    }
  }
);

export const checkInThunk = createAsyncThunk(
  'attendance/checkIn',
  async (payload: CheckInPayload, { rejectWithValue }) => {
    try {
      const response = await attendanceApi.checkIn(payload);
      return response.data.data;
    } catch {
      return rejectWithValue('Check-in failed. Please try again.');
    }
  }
);

export const checkOutThunk = createAsyncThunk(
  'attendance/checkOut',
  async (payload: CheckOutPayload, { rejectWithValue }) => {
    try {
      const response = await attendanceApi.checkOut(payload);
      return response.data.data;
    } catch {
      return rejectWithValue('Check-out failed. Please try again.');
    }
  }
);

export const fetchAttendanceStatsThunk = createAsyncThunk(
  'attendance/fetchStats',
  async ({ dateFrom, dateTo }: { dateFrom?: string; dateTo?: string }, { rejectWithValue }) => {
    try {
      const response = await attendanceApi.getStats(dateFrom, dateTo);
      return response.data.data;
    } catch {
      return rejectWithValue('Failed to fetch attendance stats.');
    }
  }
);
