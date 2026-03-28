import { createAsyncThunk } from '@reduxjs/toolkit';
import { membersApi } from '@Api/members.api';
import type { CreateMemberPayload, MembersFilters, UpdateMemberPayload } from '@Types/member.types';

export const fetchMembersThunk = createAsyncThunk(
  'members/fetchAll',
  async (filters: MembersFilters | undefined, { rejectWithValue }) => {
    try {
      const response = await membersApi.getAll(filters);
      return response.data;
    } catch {
      return rejectWithValue('Failed to fetch members.');
    }
  }
);

export const fetchMemberByIdThunk = createAsyncThunk(
  'members/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await membersApi.getById(id);
      return response.data.data;
    } catch {
      return rejectWithValue('Member not found.');
    }
  }
);

export const createMemberThunk = createAsyncThunk(
  'members/create',
  async (payload: CreateMemberPayload, { rejectWithValue }) => {
    try {
      const response = await membersApi.create(payload);
      return response.data.data;
    } catch {
      return rejectWithValue('Failed to create member.');
    }
  }
);

export const updateMemberThunk = createAsyncThunk(
  'members/update',
  async (payload: UpdateMemberPayload, { rejectWithValue }) => {
    try {
      const response = await membersApi.update(payload);
      return response.data.data;
    } catch {
      return rejectWithValue('Failed to update member.');
    }
  }
);

export const deleteMemberThunk = createAsyncThunk(
  'members/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await membersApi.delete(id);
      return id;
    } catch {
      return rejectWithValue('Failed to delete member.');
    }
  }
);
