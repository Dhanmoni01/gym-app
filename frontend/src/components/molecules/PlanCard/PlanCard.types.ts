import type { WorkoutPlan } from '@Types/plan.types';

export interface PlanCardProps {
  plan: WorkoutPlan;
  onView?: (id: string) => void;
  onAssign?: (id: string) => void;
}
