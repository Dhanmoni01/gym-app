import { createSlice } from '@reduxjs/toolkit';
import type { PlansState } from './types';
import { createPlanThunk, fetchPlanByIdThunk, fetchPlansThunk, fetchTemplatesThunk } from './actions';

const initialState: PlansState = {
  items: [],
  selectedPlan: null,
  templates: [],
  isLoading: false,
  error: null,
  pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
};

const plansSlice = createSlice({
  name: 'plans',
  initialState,
  reducers: {
    clearSelectedPlan(state) { state.selectedPlan = null; },
    clearError(state) { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlansThunk.pending, (state) => { state.isLoading = true; })
      .addCase(fetchPlansThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchPlansThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchPlanByIdThunk.fulfilled, (state, action) => {
        state.selectedPlan = action.payload;
      })
      .addCase(createPlanThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(fetchTemplatesThunk.fulfilled, (state, action) => {
        state.templates = action.payload;
      });
  },
});

export const { clearSelectedPlan, clearError } = plansSlice.actions;
export default plansSlice.reducer;
