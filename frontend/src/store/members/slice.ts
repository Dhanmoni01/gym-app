import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { MembersState } from './types';
import type { MembersFilters } from '@Types/member.types';
import {
  createMemberThunk,
  deleteMemberThunk,
  fetchMemberByIdThunk,
  fetchMembersThunk,
  updateMemberThunk,
} from './actions';

const initialState: MembersState = {
  items: [],
  selectedMember: null,
  isLoading: false,
  error: null,
  filters: { page: 1, limit: 20 },
  pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
};

const membersSlice = createSlice({
  name: 'members',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<MembersFilters>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearSelectedMember(state) {
      state.selectedMember = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembersThunk.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchMembersThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchMembersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchMemberByIdThunk.fulfilled, (state, action) => {
        state.selectedMember = action.payload;
      })
      .addCase(createMemberThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateMemberThunk.fulfilled, (state, action) => {
        const index = state.items.findIndex((m) => m.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
        if (state.selectedMember?.id === action.payload.id) {
          state.selectedMember = action.payload;
        }
      })
      .addCase(deleteMemberThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((m) => m.id !== action.payload);
      });
  },
});

export const { setFilters, clearSelectedMember, clearError } = membersSlice.actions;
export default membersSlice.reducer;
