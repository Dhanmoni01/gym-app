export interface SidebarNavItem {
  label: string;
  path: string;
  icon: string;
  badge?: number;
  permission?: string;
}

export interface SidebarProps {
  isCollapsed?: boolean;
  onToggle?: () => void;
}
