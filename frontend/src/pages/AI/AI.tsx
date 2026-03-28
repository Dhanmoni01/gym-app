import React from 'react';
import styled from 'styled-components';
import { AIChatWidget } from '@Components/organisms/AIChatWidget';
import { Topbar } from '@Components/organisms/Topbar';
import { useAIChat } from '@Hooks/useAIChat';

const PageWrapper = styled.div`
  padding: 5rem 1.5rem 2rem;
  height: 100vh;
  display: flex;
  flex-direction: column;
`;

const ChatWrapper = styled.div`
  flex: 1;
  min-height: 0;
`;

const AI: React.FC = () => {
  const { activeSession } = useAIChat();

  return (
    <>
      <Topbar title="AI Assistant" />
      <PageWrapper>
        <ChatWrapper>
          <AIChatWidget sessionId={activeSession?.id} />
        </ChatWrapper>
      </PageWrapper>
    </>
  );
};

export default AI;
