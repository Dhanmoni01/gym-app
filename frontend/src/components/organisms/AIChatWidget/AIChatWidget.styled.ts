import styled, { keyframes } from 'styled-components';

const blink = keyframes`0%, 100% { opacity: 1; } 50% { opacity: 0; }`;

export const ChatContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderCard};
  border-radius: ${({ theme }) => theme.radius.card};
  overflow: hidden;
`;

export const MessagesArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const MessageBubble = styled.div<{ $isUser: boolean }>`
  max-width: 75%;
  align-self: ${({ $isUser }) => ($isUser ? 'flex-end' : 'flex-start')};
  background: ${({ $isUser, theme }) =>
    $isUser
      ? theme.colors.gmColorBackgroundAccent
      : theme.colors.gmColorBackgroundElevated};
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  border-radius: ${({ $isUser, theme }) =>
    $isUser
      ? `${theme.radius.lg} ${theme.radius.lg} ${theme.radius.sm} ${theme.radius.lg}`
      : `${theme.radius.lg} ${theme.radius.lg} ${theme.radius.lg} ${theme.radius.sm}`};
  padding: 0.75rem 1rem;
  font-size: 0.9375rem;
  line-height: 1.5;
  border: 1px solid ${({ $isUser, theme }) =>
    $isUser ? 'transparent' : theme.colors.gmColorBorderDefault};
`;

export const StreamingCursor = styled.span`
  display: inline-block;
  width: 2px;
  height: 1em;
  background: currentColor;
  margin-left: 2px;
  vertical-align: middle;
  animation: ${blink} 1s step-end infinite;
`;

export const ChatInputArea = styled.div`
  display: flex;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-top: 1px solid ${({ theme }) => theme.colors.gmColorBorderDivider};
  background: ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
`;

export const ChatInput = styled.textarea`
  flex: 1;
  background: ${({ theme }) => theme.colors.gmColorBackgroundInput};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderInput};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 0.625rem 0.875rem;
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: 0.9375rem;
  resize: none;
  rows: 2;
  outline: none;
  transition: border-color 0.15s ease;
  line-height: 1.5;

  &::placeholder { color: ${({ theme }) => theme.colors.gmColorTextPlaceholder}; }

  &:focus { border-color: ${({ theme }) => theme.colors.gmColorBorderFocus}; }
`;

export const EmptyChat = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex: 1;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  font-size: 0.9375rem;
  text-align: center;
  padding: 2rem;
`;
