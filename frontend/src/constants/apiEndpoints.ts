const API_V1 = '/api/v1';

export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: `${API_V1}/auth/login`,
    REGISTER: `${API_V1}/auth/register`,
    LOGOUT: `${API_V1}/auth/logout`,
    REFRESH_TOKEN: `${API_V1}/auth/refresh`,
    FORGOT_PASSWORD: `${API_V1}/auth/forgot-password`,
    RESET_PASSWORD: `${API_V1}/auth/reset-password`,
    ME: `${API_V1}/auth/me`,
    CHANGE_PASSWORD: `${API_V1}/auth/change-password`,
  },

  // Members
  MEMBERS: {
    BASE: `${API_V1}/members`,
    BY_ID: (id: string) => `${API_V1}/members/${id}`,
    SEARCH: `${API_V1}/members/search`,
    STATS: `${API_V1}/members/stats`,
  },

  // Attendance
  ATTENDANCE: {
    BASE: `${API_V1}/attendance`,
    BY_ID: (id: string) => `${API_V1}/attendance/${id}`,
    CHECK_IN: `${API_V1}/attendance/check-in`,
    CHECK_OUT: `${API_V1}/attendance/check-out`,
    STATS: `${API_V1}/attendance/stats`,
    MEMBER: (memberId: string) => `${API_V1}/attendance/member/${memberId}`,
  },

  // Plans
  PLANS: {
    BASE: `${API_V1}/plans`,
    BY_ID: (id: string) => `${API_V1}/plans/${id}`,
    ASSIGN: `${API_V1}/plans/assign`,
    TEMPLATES: `${API_V1}/plans/templates`,
  },

  // AI
  AI: {
    CHAT: `${API_V1}/ai/chat`,
    SESSIONS: `${API_V1}/ai/sessions`,
    SESSION_BY_ID: (id: string) => `${API_V1}/ai/sessions/${id}`,
    INSIGHTS: `${API_V1}/ai/insights`,
    STREAM: `${API_V1}/ai/chat/stream`,
  },
} as const;
