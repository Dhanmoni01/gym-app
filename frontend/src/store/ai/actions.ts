import { createAsyncThunk } from '@reduxjs/toolkit';
import { aiApi } from '@Api/ai.api';
import type { SendMessagePayload } from '@Types/ai.types';

export const fetchSessionsThunk = createAsyncThunk(
  'ai/fetchSessions',
  async (_, { rejectWithValue }) => {
    try {
      const response = await aiApi.getSessions();
      return response.data.data;
    } catch {
      return rejectWithValue('Failed to load chat sessions.');
    }
  }
);

export const sendMessageThunk = createAsyncThunk(
  'ai/sendMessage',
  async (payload: SendMessagePayload, { rejectWithValue }) => {
    try {
      const response = await aiApi.sendMessage(payload);
      return { sessionId: payload.sessionId, message: response.data.data };
    } catch {
      return rejectWithValue('Failed to send message.');
    }
  }
);

export const deleteSessionThunk = createAsyncThunk(
  'ai/deleteSession',
  async (id: string, { rejectWithValue }) => {
    try {
      await aiApi.deleteSession(id);
      return id;
    } catch {
      return rejectWithValue('Failed to delete session.');
    }
  }
);
