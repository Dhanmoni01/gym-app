import type { UserRole } from '@Types/auth.types';

export const ROLES: Record<string, UserRole> = {
  ADMIN: 'admin',
  TRAINER: 'trainer',
  RECEPTIONIST: 'receptionist',
  MEMBER: 'member',
} as const;

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Administrator',
  trainer: 'Trainer',
  receptionist: 'Receptionist',
  member: 'Member',
};

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin: [
    'manage:members',
    'manage:plans',
    'manage:attendance',
    'manage:billing',
    'manage:settings',
    'view:reports',
    'use:ai',
  ],
  trainer: [
    'view:members',
    'manage:plans',
    'view:attendance',
    'use:ai',
  ],
  receptionist: [
    'view:members',
    'manage:attendance',
    'view:plans',
  ],
  member: [
    'view:own_profile',
    'view:own_attendance',
    'view:own_plans',
  ],
};

export function hasPermission(role: UserRole, permission: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}
