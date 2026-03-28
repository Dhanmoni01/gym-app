import type { WorkoutPlan } from '@Types/plan.types';

export interface PlansState {
  items: WorkoutPlan[];
  selectedPlan: WorkoutPlan | null;
  templates: WorkoutPlan[];
  isLoading: boolean;
  error: string | null;
  pagination: { page: number; limit: number; total: number; totalPages: number };
}
