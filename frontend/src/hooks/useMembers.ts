import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@Store/store';
import {
  fetchMembersThunk,
  fetchMemberByIdThunk,
  createMemberThunk,
  updateMemberThunk,
  deleteMemberThunk,
} from '@Store/members/actions';
import {
  selectMembers,
  selectSelectedMember,
  selectMembersLoading,
  selectMembersError,
  selectMembersPagination,
  selectMembersFilters,
} from '@Store/members/selectors';
import { setFilters, clearSelectedMember } from '@Store/members/slice';
import type { CreateMemberPayload, MembersFilters, UpdateMemberPayload } from '@Types/member.types';

export function useMembers(autoFetch = false) {
  const dispatch = useAppDispatch();

  const members = useAppSelector(selectMembers);
  const selectedMember = useAppSelector(selectSelectedMember);
  const isLoading = useAppSelector(selectMembersLoading);
  const error = useAppSelector(selectMembersError);
  const pagination = useAppSelector(selectMembersPagination);
  const filters = useAppSelector(selectMembersFilters);

  useEffect(() => {
    if (autoFetch) dispatch(fetchMembersThunk(filters));
  }, [autoFetch, dispatch, filters]);

  const fetchMembers = useCallback(
    (f?: MembersFilters) => dispatch(fetchMembersThunk(f)),
    [dispatch]
  );

  const fetchById = useCallback((id: string) => dispatch(fetchMemberByIdThunk(id)), [dispatch]);

  const createMember = useCallback(
    (payload: CreateMemberPayload) => dispatch(createMemberThunk(payload)),
    [dispatch]
  );

  const updateMember = useCallback(
    (payload: UpdateMemberPayload) => dispatch(updateMemberThunk(payload)),
    [dispatch]
  );

  const deleteMember = useCallback((id: string) => dispatch(deleteMemberThunk(id)), [dispatch]);

  const updateFilters = useCallback(
    (f: MembersFilters) => dispatch(setFilters(f)),
    [dispatch]
  );

  const clearSelected = useCallback(() => dispatch(clearSelectedMember()), [dispatch]);

  return {
    members, selectedMember, isLoading, error, pagination, filters,
    fetchMembers, fetchById, createMember, updateMember, deleteMember,
    updateFilters, clearSelected,
  };
}
