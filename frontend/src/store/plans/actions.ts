import { createAsyncThunk } from '@reduxjs/toolkit';
import { plansApi } from '@Api/plans.api';
import type { AssignPlanPayload, CreatePlanPayload } from '@Types/plan.types';

export const fetchPlansThunk = createAsyncThunk('plans/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const response = await plansApi.getAll();
    return response.data;
  } catch {
    return rejectWithValue('Failed to fetch plans.');
  }
});

export const fetchPlanByIdThunk = createAsyncThunk(
  'plans/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await plansApi.getById(id);
      return response.data.data;
    } catch {
      return rejectWithValue('Plan not found.');
    }
  }
);

export const createPlanThunk = createAsyncThunk(
  'plans/create',
  async (payload: CreatePlanPayload, { rejectWithValue }) => {
    try {
      const response = await plansApi.create(payload);
      return response.data.data;
    } catch {
      return rejectWithValue('Failed to create plan.');
    }
  }
);

export const assignPlanThunk = createAsyncThunk(
  'plans/assign',
  async (payload: AssignPlanPayload, { rejectWithValue }) => {
    try {
      await plansApi.assign(payload);
      return payload;
    } catch {
      return rejectWithValue('Failed to assign plan.');
    }
  }
);

export const fetchTemplatesThunk = createAsyncThunk(
  'plans/fetchTemplates',
  async (_, { rejectWithValue }) => {
    try {
      const response = await plansApi.getTemplates();
      return response.data.data;
    } catch {
      return rejectWithValue('Failed to fetch templates.');
    }
  }
);
