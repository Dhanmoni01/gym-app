import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@Components/atoms/Button';
import { useAIChat } from '@Hooks/useAIChat';
import {
  ChatContainer,
  ChatInput,
  ChatInputArea,
  EmptyChat,
  MessageBubble,
  MessagesArea,
  StreamingCursor,
} from './AIChatWidget.styled';
import type { AIChatWidgetProps } from './AIChatWidget.types';

const AIChatWidget: React.FC<AIChatWidgetProps> = ({
  sessionId,
  placeholder = 'Ask anything about your gym, members, or plans…',
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { activeSession, isStreaming, sendMessage } = useAIChat();

  const messages = activeSession?.messages ?? [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isStreaming) return;
    sendMessage({ sessionId, message: input.trim() });
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <ChatContainer>
      <MessagesArea>
        {messages.length === 0 ? (
          <EmptyChat>
            <span style={{ fontSize: '2.5rem' }}>🤖</span>
            <p>GymFlow AI is ready. Ask about member insights, workout recommendations, or attendance patterns.</p>
          </EmptyChat>
        ) : (
          messages.map((msg) => (
            <MessageBubble key={msg.id} $isUser={msg.role === 'user'}>
              {msg.content}
              {msg.isStreaming && <StreamingCursor aria-hidden="true" />}
            </MessageBubble>
          ))
        )}
        <div ref={messagesEndRef} />
      </MessagesArea>

      <ChatInputArea>
        <ChatInput
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={2}
          disabled={isStreaming}
          aria-label="Chat input"
        />
        <Button
          variant="primary"
          size="md"
          onClick={handleSend}
          disabled={!input.trim()}
          isLoading={isStreaming}
          aria-label="Send message"
        >
          Send
        </Button>
      </ChatInputArea>
    </ChatContainer>
  );
};

export default AIChatWidget;
