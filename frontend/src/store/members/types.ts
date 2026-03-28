import type { Member, MembersFilters } from '@Types/member.types';

export interface MembersState {
  items: Member[];
  selectedMember: Member | null;
  isLoading: boolean;
  error: string | null;
  filters: MembersFilters;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
