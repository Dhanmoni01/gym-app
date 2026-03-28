import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '@Constants/routes';
import {
  CollapseButton,
  LogoIcon,
  LogoText,
  NavIcon,
  NavItem,
  NavLabel,
  NavList,
  SidebarContainer,
  SidebarLogo,
} from './Sidebar.styled';
import type { SidebarNavItem, SidebarProps } from './Sidebar.types';

const NAV_ITEMS: SidebarNavItem[] = [
  { label: 'Dashboard', path: ROUTES.DASHBOARD, icon: '📊' },
  { label: 'Members', path: ROUTES.MEMBERS, icon: '👥' },
  { label: 'Attendance', path: ROUTES.ATTENDANCE, icon: '📋' },
  { label: 'Plans', path: ROUTES.PLANS, icon: '🏋️' },
  { label: 'AI Assistant', path: ROUTES.AI, icon: '🤖' },
];

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed = false, onToggle }) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <SidebarContainer $collapsed={isCollapsed}>
      <SidebarLogo $collapsed={isCollapsed}>
        <LogoIcon aria-hidden="true">🔥</LogoIcon>
        {!isCollapsed && <LogoText>GymFlow</LogoText>}
      </SidebarLogo>

      <NavList aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <NavItem
            key={item.path}
            $active={location.pathname.startsWith(item.path)}
            $collapsed={isCollapsed}
            onClick={() => navigate(item.path)}
            role="link"
            aria-current={location.pathname.startsWith(item.path) ? 'page' : undefined}
            title={isCollapsed ? item.label : undefined}
          >
            <NavIcon aria-hidden="true">{item.icon}</NavIcon>
            {!isCollapsed && <NavLabel>{item.label}</NavLabel>}
          </NavItem>
        ))}
      </NavList>

      <CollapseButton onClick={onToggle} aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
        {isCollapsed ? '→' : '←'}
      </CollapseButton>
    </SidebarContainer>
  );
};

export default Sidebar;
