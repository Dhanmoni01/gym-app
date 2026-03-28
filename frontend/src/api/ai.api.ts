import { axiosInstance } from './axiosInstance';
import { API_ENDPOINTS } from '@Constants/apiEndpoints';
import type { ApiResponse } from '@Types/api.types';
import type { AIInsight, ChatMessage, ChatSession, SendMessagePayload } from '@Types/ai.types';

export const aiApi = {
  getSessions: () =>
    axiosInstance.get<ApiResponse<ChatSession[]>>(API_ENDPOINTS.AI.SESSIONS),

  getSessionById: (id: string) =>
    axiosInstance.get<ApiResponse<ChatSession>>(API_ENDPOINTS.AI.SESSION_BY_ID(id)),

  sendMessage: (payload: SendMessagePayload) =>
    axiosInstance.post<ApiResponse<ChatMessage>>(API_ENDPOINTS.AI.CHAT, payload),

  deleteSession: (id: string) =>
    axiosInstance.delete<ApiResponse<null>>(API_ENDPOINTS.AI.SESSION_BY_ID(id)),

  getInsights: () =>
    axiosInstance.get<ApiResponse<AIInsight[]>>(API_ENDPOINTS.AI.INSIGHTS),

  /** Returns a ReadableStream for server-sent events streaming. */
  streamMessage: (payload: SendMessagePayload): EventSource => {
    const params = new URLSearchParams({ message: payload.message });
    if (payload.sessionId) params.set('sessionId', payload.sessionId);
    return new EventSource(`${API_ENDPOINTS.AI.STREAM}?${params.toString()}`);
  },
};
