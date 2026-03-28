import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Button } from '@Components/atoms/Button';
import { SearchBar } from '@Components/molecules/SearchBar';
import { MembersTable } from '@Components/organisms/MembersTable';
import { Topbar } from '@Components/organisms/Topbar';
import { useDebounce } from '@Hooks/useDebounce';
import { useMembers } from '@Hooks/useMembers';

const PageWrapper = styled.div`
  padding: 5rem 1.5rem 2rem;
`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  gap: 1rem;
  flex-wrap: wrap;
`;

const PageTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  margin: 0;
`;

const Members: React.FC = () => {
  const { members, isLoading, fetchMembers, deleteMember } = useMembers();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    fetchMembers({ search: debouncedSearch || undefined });
  }, [debouncedSearch]);

  return (
    <>
      <Topbar title="Members" />
      <PageWrapper>
        <PageHeader>
          <PageTitle>Members ({members.length})</PageTitle>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <SearchBar
              value={search}
              onChange={setSearch}
              onClear={() => setSearch('')}
              placeholder="Search members…"
            />
            <Button variant="primary" size="md">+ Add Member</Button>
          </div>
        </PageHeader>
        <MembersTable
          members={members}
          isLoading={isLoading}
          onDelete={(id) => deleteMember(id)}
        />
      </PageWrapper>
    </>
  );
};

export default Members;
