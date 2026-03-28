import type { RootState } from '../store';

export const selectPlans = (state: RootState) => state.plans.items;
export const selectSelectedPlan = (state: RootState) => state.plans.selectedPlan;
export const selectPlanTemplates = (state: RootState) => state.plans.templates;
export const selectPlansLoading = (state: RootState) => state.plans.isLoading;
export const selectPlansError = (state: RootState) => state.plans.error;
