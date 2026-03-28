export type MemberStatus = 'active' | 'inactive' | 'suspended' | 'pending';

export type MembershipTier = 'basic' | 'standard' | 'premium' | 'vip';

export type Gender = 'male' | 'female' | 'other' | 'prefer_not_to_say';

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  tier: MembershipTier;
  startDate: string;
  endDate: string;
  price: number;
  autoRenew: boolean;
}

export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  gender: Gender;
  dateOfBirth: string;
  avatarUrl?: string;
  status: MemberStatus;
  membership: MembershipPlan;
  emergencyContact?: EmergencyContact;
  joinDate: string;
  lastCheckIn?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMemberPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: Gender;
  dateOfBirth: string;
  membershipTier: MembershipTier;
  emergencyContact?: EmergencyContact;
  notes?: string;
}

export interface UpdateMemberPayload extends Partial<CreateMemberPayload> {
  id: string;
  status?: MemberStatus;
}

export interface MembersFilters {
  status?: MemberStatus;
  tier?: MembershipTier;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: keyof Member;
  sortOrder?: 'asc' | 'desc';
}
