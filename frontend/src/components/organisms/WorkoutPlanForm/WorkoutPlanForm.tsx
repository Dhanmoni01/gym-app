import React, { useState } from 'react';
import { Button } from '@Components/atoms/Button';
import { Input } from '@Components/atoms/Input';
import { FormField } from '@Components/molecules/FormField';
import type { CreatePlanPayload, DifficultyLevel, PlanCategory } from '@Types/plan.types';
import {
  FormActions,
  FormGrid,
  FormSection,
  FormWrapper,
  SectionTitle,
  StyledSelect,
} from './WorkoutPlanForm.styled';
import type { WorkoutPlanFormProps } from './WorkoutPlanForm.types';

const WorkoutPlanForm: React.FC<WorkoutPlanFormProps> = ({
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting,
}) => {
  const [values, setValues] = useState<Partial<CreatePlanPayload>>({
    name: '',
    description: '',
    category: 'strength',
    difficulty: 'beginner',
    durationWeeks: 4,
    daysPerWeek: 3,
    targetMuscles: [],
    days: [],
    ...initialValues,
  });

  const set = (field: keyof CreatePlanPayload, value: unknown) =>
    setValues((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values as CreatePlanPayload);
  };

  return (
    <FormWrapper onSubmit={handleSubmit}>
      <FormSection>
        <SectionTitle>Basic Information</SectionTitle>
        <FormGrid>
          <FormField label="Plan Name" required htmlFor="plan-name">
            <Input
              id="plan-name"
              value={values.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="e.g. 8-Week Strength Builder"
              required
            />
          </FormField>
          <FormField label="Category" htmlFor="plan-category">
            <StyledSelect
              id="plan-category"
              value={values.category}
              onChange={(e) => set('category', e.target.value as PlanCategory)}
            >
              {(['strength', 'cardio', 'flexibility', 'hiit', 'yoga', 'custom'] as PlanCategory[]).map(
                (cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                )
              )}
            </StyledSelect>
          </FormField>
          <FormField label="Difficulty" htmlFor="plan-difficulty">
            <StyledSelect
              id="plan-difficulty"
              value={values.difficulty}
              onChange={(e) => set('difficulty', e.target.value as DifficultyLevel)}
            >
              {(['beginner', 'intermediate', 'advanced', 'elite'] as DifficultyLevel[]).map((d) => (
                <option key={d} value={d}>
                  {d.charAt(0).toUpperCase() + d.slice(1)}
                </option>
              ))}
            </StyledSelect>
          </FormField>
          <FormField label="Duration (weeks)" htmlFor="plan-weeks">
            <Input
              id="plan-weeks"
              type="number"
              min={1}
              max={52}
              value={values.durationWeeks}
              onChange={(e) => set('durationWeeks', Number(e.target.value))}
            />
          </FormField>
          <FormField label="Days per Week" htmlFor="plan-days">
            <Input
              id="plan-days"
              type="number"
              min={1}
              max={7}
              value={values.daysPerWeek}
              onChange={(e) => set('daysPerWeek', Number(e.target.value))}
            />
          </FormField>
        </FormGrid>
        <FormField label="Description" htmlFor="plan-description">
          <Input
            id="plan-description"
            value={values.description}
            onChange={(e) => set('description', e.target.value)}
            placeholder="Brief description of the workout plan…"
          />
        </FormField>
      </FormSection>

      <FormActions>
        {onCancel && (
          <Button variant="ghost" type="button" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button variant="primary" type="submit" isLoading={isSubmitting}>
          Save Plan
        </Button>
      </FormActions>
    </FormWrapper>
  );
};

export default WorkoutPlanForm;
