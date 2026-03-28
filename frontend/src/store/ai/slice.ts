import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AIState } from './types';
import type { ChatMessage } from '@Types/ai.types';
import { deleteSessionThunk, fetchSessionsThunk, sendMessageThunk } from './actions';

const initialState: AIState = {
  sessions: [],
  activeSessionId: null,
  isLoading: false,
  isStreaming: false,
  error: null,
};

const aiSlice = createSlice({
  name: 'ai',
  initialState,
  reducers: {
    setActiveSession(state, action: PayloadAction<string | null>) {
      state.activeSessionId = action.payload;
    },
    appendStreamToken(
      state,
      action: PayloadAction<{ sessionId: string; messageId: string; token: string }>
    ) {
      const session = state.sessions.find((s) => s.id === action.payload.sessionId);
      if (!session) return;
      const message = session.messages.find((m) => m.id === action.payload.messageId);
      if (message) message.content += action.payload.token;
    },
    setStreaming(state, action: PayloadAction<boolean>) {
      state.isStreaming = action.payload;
    },
    clearError(state) { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSessionsThunk.pending, (state) => { state.isLoading = true; })
      .addCase(fetchSessionsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.sessions = action.payload;
      })
      .addCase(fetchSessionsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(sendMessageThunk.fulfilled, (state, action) => {
        const { sessionId, message } = action.payload;
        const session = state.sessions.find((s) => s.id === sessionId);
        if (session) {
          session.messages.push(message as ChatMessage);
        }
      })
      .addCase(deleteSessionThunk.fulfilled, (state, action) => {
        state.sessions = state.sessions.filter((s) => s.id !== action.payload);
        if (state.activeSessionId === action.payload) state.activeSessionId = null;
      });
  },
});

export const { setActiveSession, appendStreamToken, setStreaming, clearError } = aiSlice.actions;
export default aiSlice.reducer;
