import { useCallback, useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@Store/store';
import { fetchSessionsThunk, sendMessageThunk, deleteSessionThunk } from '@Store/ai/actions';
import {
  selectAISessions,
  selectActiveSession,
  selectAILoading,
  selectAIStreaming,
  selectAIError,
} from '@Store/ai/selectors';
import { setActiveSession, appendStreamToken, setStreaming } from '@Store/ai/slice';
import { aiApi } from '@Api/ai.api';
import type { SendMessagePayload } from '@Types/ai.types';

export function useAIChat() {
  const dispatch = useAppDispatch();
  const eventSourceRef = useRef<EventSource | null>(null);

  const sessions = useAppSelector(selectAISessions);
  const activeSession = useAppSelector(selectActiveSession);
  const isLoading = useAppSelector(selectAILoading);
  const isStreaming = useAppSelector(selectAIStreaming);
  const error = useAppSelector(selectAIError);

  useEffect(() => {
    dispatch(fetchSessionsThunk());
  }, [dispatch]);

  useEffect(() => {
    return () => { eventSourceRef.current?.close(); };
  }, []);

  const sendMessage = useCallback(
    (payload: SendMessagePayload) => dispatch(sendMessageThunk(payload)),
    [dispatch]
  );

  const streamMessage = useCallback(
    (payload: SendMessagePayload) => {
      eventSourceRef.current?.close();
      const es = aiApi.streamMessage(payload);
      dispatch(setStreaming(true));

      es.onmessage = (event: MessageEvent<string>) => {
        const parsed = JSON.parse(event.data) as { token: string; messageId: string; done?: boolean };
        if (parsed.done) {
          dispatch(setStreaming(false));
          es.close();
          return;
        }
        dispatch(
          appendStreamToken({
            sessionId: payload.sessionId ?? '',
            messageId: parsed.messageId,
            token: parsed.token,
          })
        );
      };

      es.onerror = () => {
        dispatch(setStreaming(false));
        es.close();
      };

      eventSourceRef.current = es;
    },
    [dispatch]
  );

  const setActive = useCallback(
    (id: string | null) => dispatch(setActiveSession(id)),
    [dispatch]
  );

  const deleteSession = useCallback(
    (id: string) => dispatch(deleteSessionThunk(id)),
    [dispatch]
  );

  return {
    sessions, activeSession, isLoading, isStreaming, error,
    sendMessage, streamMessage, setActive, deleteSession,
  };
}
