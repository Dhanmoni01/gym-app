import type { RootState } from '../store';

export const selectAISessions = (state: RootState) => state.ai.sessions;
export const selectActiveSessionId = (state: RootState) => state.ai.activeSessionId;
export const selectActiveSession = (state: RootState) =>
  state.ai.sessions.find((s) => s.id === state.ai.activeSessionId) ?? null;
export const selectAILoading = (state: RootState) => state.ai.isLoading;
export const selectAIStreaming = (state: RootState) => state.ai.isStreaming;
export const selectAIError = (state: RootState) => state.ai.error;
