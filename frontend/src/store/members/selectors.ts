import type { RootState } from '../store';

export const selectMembers = (state: RootState) => state.members.items;
export const selectSelectedMember = (state: RootState) => state.members.selectedMember;
export const selectMembersLoading = (state: RootState) => state.members.isLoading;
export const selectMembersError = (state: RootState) => state.members.error;
export const selectMembersPagination = (state: RootState) => state.members.pagination;
export const selectMembersFilters = (state: RootState) => state.members.filters;
export const selectMemberById = (id: string) => (state: RootState) =>
  state.members.items.find((m) => m.id === id);
