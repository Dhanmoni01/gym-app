import React from 'react';
import { Avatar } from '@Components/atoms/Avatar';
import { useAuth } from '@Hooks/useAuth';
import {
  IconButton,
  NotifButton,
  NotifDot,
  PageTitle,
  TitleGroup,
  TopbarContainer,
  TopbarLeft,
  TopbarRight,
  TopbarSearch,
  TopbarSearchInput,
  TopbarSubtitle,
} from './Topbar.styled';
import type { TopbarProps } from './Topbar.types';

const Topbar: React.FC<TopbarProps> = ({
  title,
  subtitle,
  sidebarCollapsed = false,
  showSearch = false,
  searchPlaceholder = 'Search…',
  showNotification = true,
  hasUnreadNotification = true,
  showSettings = false,
}) => {
  const { user } = useAuth();
  const sidebarWidth = sidebarCollapsed ? '4.5rem' : '15rem';

  return (
    <TopbarContainer $sidebarWidth={sidebarWidth}>
      <TopbarLeft>
        {title && (
          <TitleGroup>
            <PageTitle>{title}</PageTitle>
            {subtitle && <TopbarSubtitle>{subtitle}</TopbarSubtitle>}
          </TitleGroup>
        )}
        {showSearch && (
          <TopbarSearch>
            <span aria-hidden="true">🔍</span>
            <TopbarSearchInput placeholder={searchPlaceholder} />
          </TopbarSearch>
        )}
      </TopbarLeft>
      <TopbarRight>
        {showSettings && (
          <IconButton aria-label="Settings">⚙️</IconButton>
        )}
        {showNotification && (
          <NotifButton aria-label="Notifications">
            🔔
            {hasUnreadNotification && <NotifDot aria-hidden="true" />}
          </NotifButton>
        )}
        <Avatar
          src={user?.avatarUrl}
          initials={user ? `${user.firstName[0]}${user.lastName[0]}` : 'U'}
          alt={user ? `${user.firstName} ${user.lastName}` : 'User'}
          size="sm"
        />
      </TopbarRight>
    </TopbarContainer>
  );
};

export default Topbar;
