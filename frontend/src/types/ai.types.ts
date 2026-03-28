export type MessageRole = 'user' | 'assistant' | 'system';

export type AIModel = 'gymflow-gpt' | 'nutritionist' | 'trainer-ai';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  model: AIModel;
  createdAt: string;
  updatedAt: string;
}

export interface SendMessagePayload {
  sessionId?: string;
  message: string;
  model?: AIModel;
  context?: {
    memberId?: string;
    planId?: string;
  };
}

export interface AIState {
  sessions: ChatSession[];
  activeSessionId: string | null;
  isLoading: boolean;
  isStreaming: boolean;
  error: string | null;
}

export interface AIInsight {
  id: string;
  type: 'member_churn' | 'peak_hours' | 'plan_recommendation' | 'revenue_forecast';
  title: string;
  description: string;
  confidence: number;
  actionable: boolean;
  data?: Record<string, unknown>;
  createdAt: string;
}
