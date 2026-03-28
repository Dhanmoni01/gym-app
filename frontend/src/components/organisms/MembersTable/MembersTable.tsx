import React from 'react';
import { Avatar } from '@Components/atoms/Avatar';
import { Badge } from '@Components/atoms/Badge';
import { Button } from '@Components/atoms/Button';
import { Spinner } from '@Components/atoms/Spinner';
import { MEMBER_STATUS_COLORS, MEMBER_STATUS_LABELS, MEMBERSHIP_TIER_LABELS } from '@Constants/memberStatus';
import { formatDate } from '@Utils/formatDate';
import type { BadgeVariant } from '@Components/atoms/Badge';
import {
  ActionsCell,
  EmptyRow,
  MemberCell,
  MemberEmailText,
  MemberNameText,
  StyledTable,
  TableWrapper,
  Td,
  Th,
  Thead,
  Tr,
} from './MembersTable.styled';
import type { MembersTableProps } from './MembersTable.types';

const MembersTable: React.FC<MembersTableProps> = ({
  members,
  isLoading,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <TableWrapper>
      <StyledTable>
        <Thead>
          <tr>
            <Th>Member</Th>
            <Th>Status</Th>
            <Th>Membership</Th>
            <Th>Join Date</Th>
            <Th>Last Check-in</Th>
            <Th>Actions</Th>
          </tr>
        </Thead>
        <tbody>
          {isLoading ? (
            <EmptyRow>
              <td colSpan={6}>
                <Spinner size="md" />
              </td>
            </EmptyRow>
          ) : members.length === 0 ? (
            <EmptyRow>
              <td colSpan={6}>No members found.</td>
            </EmptyRow>
          ) : (
            members.map((member) => (
              <Tr key={member.id} onClick={() => onView?.(member.id)} style={{ cursor: 'pointer' }}>
                <Td>
                  <MemberCell>
                    <Avatar
                      src={member.avatarUrl}
                      initials={`${member.firstName[0]}${member.lastName[0]}`}
                      alt={member.fullName}
                      size="sm"
                    />
                    <div>
                      <MemberNameText>{member.fullName}</MemberNameText>
                      <br />
                      <MemberEmailText>{member.email}</MemberEmailText>
                    </div>
                  </MemberCell>
                </Td>
                <Td>
                  <Badge
                    variant={MEMBER_STATUS_COLORS[member.status] as BadgeVariant}
                    size="sm"
                    dot
                  >
                    {MEMBER_STATUS_LABELS[member.status]}
                  </Badge>
                </Td>
                <Td>{MEMBERSHIP_TIER_LABELS[member.membership.tier]}</Td>
                <Td>{formatDate(member.joinDate)}</Td>
                <Td>{member.lastCheckIn ? formatDate(member.lastCheckIn) : '—'}</Td>
                <Td onClick={(e) => e.stopPropagation()}>
                  <ActionsCell>
                    {onEdit && (
                      <Button variant="ghost" size="xs" onClick={() => onEdit(member.id)}>
                        Edit
                      </Button>
                    )}
                    {onDelete && (
                      <Button variant="danger" size="xs" onClick={() => onDelete(member.id)}>
                        Delete
                      </Button>
                    )}
                  </ActionsCell>
                </Td>
              </Tr>
            ))
          )}
        </tbody>
      </StyledTable>
    </TableWrapper>
  );
};

export default MembersTable;
