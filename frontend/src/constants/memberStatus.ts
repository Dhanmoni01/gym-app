import type { MemberStatus, MembershipTier } from '@Types/member.types';

export const MEMBER_STATUS_LABELS: Record<MemberStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
  suspended: 'Suspended',
  pending: 'Pending',
};

export const MEMBER_STATUS_COLORS: Record<MemberStatus, string> = {
  active: 'success',
  inactive: 'neutral',
  suspended: 'danger',
  pending: 'warning',
};

export const MEMBERSHIP_TIER_LABELS: Record<MembershipTier, string> = {
  basic: 'Basic',
  standard: 'Standard',
  premium: 'Premium',
  vip: 'VIP',
};

export const MEMBERSHIP_TIER_PRICES: Record<MembershipTier, number> = {
  basic: 29.99,
  standard: 49.99,
  premium: 79.99,
  vip: 149.99,
};

export const MEMBERSHIP_TIER_COLORS: Record<MembershipTier, string> = {
  basic: '#9E9E9E',
  standard: '#42A5F5',
  premium: '#AB47BC',
  vip: '#FF5722',
};
