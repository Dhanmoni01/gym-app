export type PlanCategory = 'strength' | 'cardio' | 'flexibility' | 'hiit' | 'yoga' | 'custom';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'elite';

export type ExerciseType = 'reps' | 'duration' | 'distance';

export interface Exercise {
  id: string;
  name: string;
  sets?: number;
  reps?: number;
  duration?: number; // in seconds
  distance?: number; // in meters
  restTime?: number; // in seconds
  weight?: number; // in kg
  type: ExerciseType;
  notes?: string;
  videoUrl?: string;
}

export interface WorkoutDay {
  day: number; // 1-7
  dayName: string;
  exercises: Exercise[];
  isRestDay: boolean;
  notes?: string;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description: string;
  category: PlanCategory;
  difficulty: DifficultyLevel;
  durationWeeks: number;
  daysPerWeek: number;
  estimatedCalories?: number;
  targetMuscles: string[];
  days: WorkoutDay[];
  assignedMemberIds: string[];
  createdBy: string;
  isTemplate: boolean;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePlanPayload {
  name: string;
  description: string;
  category: PlanCategory;
  difficulty: DifficultyLevel;
  durationWeeks: number;
  daysPerWeek: number;
  targetMuscles: string[];
  days: Omit<WorkoutDay, 'id'>[];
  isTemplate?: boolean;
  isPublic?: boolean;
}

export interface AssignPlanPayload {
  planId: string;
  memberIds: string[];
  startDate: string;
}
