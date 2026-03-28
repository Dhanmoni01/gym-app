import type { CreatePlanPayload } from '@Types/plan.types';

export interface WorkoutPlanFormProps {
  initialValues?: Partial<CreatePlanPayload>;
  onSubmit: (values: CreatePlanPayload) => void;
  onCancel?: () => void;
  isSubmitting?: boolean;
}
