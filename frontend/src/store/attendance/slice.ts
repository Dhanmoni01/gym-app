import { createSlice } from '@reduxjs/toolkit';
import type { AttendanceState } from './types';
import {
  checkInThunk,
  checkOutThunk,
  fetchAttendanceStatsThunk,
  fetchAttendanceThunk,
} from './actions';

const initialState: AttendanceState = {
  records: [],
  stats: null,
  isLoading: false,
  isCheckingIn: false,
  error: null,
  pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
};

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    clearError(state) { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAttendanceThunk.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchAttendanceThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.records = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchAttendanceThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(checkInThunk.pending, (state) => { state.isCheckingIn = true; })
      .addCase(checkInThunk.fulfilled, (state, action) => {
        state.isCheckingIn = false;
        state.records.unshift(action.payload);
      })
      .addCase(checkInThunk.rejected, (state, action) => {
        state.isCheckingIn = false;
        state.error = action.payload as string;
      })
      .addCase(checkOutThunk.fulfilled, (state, action) => {
        const index = state.records.findIndex((r) => r.id === action.payload.id);
        if (index !== -1) state.records[index] = action.payload;
      })
      .addCase(fetchAttendanceStatsThunk.fulfilled, (state, action) => {
        state.stats = action.payload;
      });
  },
});

export const { clearError } = attendanceSlice.actions;
export default attendanceSlice.reducer;
