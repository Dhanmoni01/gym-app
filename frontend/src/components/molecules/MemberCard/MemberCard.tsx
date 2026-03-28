import React from 'react';
import { Avatar } from '@Components/atoms/Avatar';
import { Badge } from '@Components/atoms/Badge';
import { Button } from '@Components/atoms/Button';
import { MEMBER_STATUS_COLORS, MEMBER_STATUS_LABELS } from '@Constants/memberStatus';
import type { BadgeVariant } from '@Components/atoms/Badge';
import { CardActions, CardContainer, MemberInfo, MemberMeta, MemberName } from './MemberCard.styled';
import type { MemberCardProps } from './MemberCard.types';

const MemberCard: React.FC<MemberCardProps> = ({ member, onView, onEdit, onDelete }) => {
  return (
    <CardContainer onClick={() => onView?.(member.id)}>
      <Avatar
        src={member.avatarUrl}
        initials={`${member.firstName[0]}${member.lastName[0]}`}
        alt={member.fullName}
        size="md"
      />
      <MemberInfo>
        <MemberName>{member.fullName}</MemberName>
        <MemberMeta>{member.email}</MemberMeta>
      </MemberInfo>
      <Badge
        variant={MEMBER_STATUS_COLORS[member.status] as BadgeVariant}
        size="sm"
        dot
      >
        {MEMBER_STATUS_LABELS[member.status]}
      </Badge>
      <CardActions onClick={(e) => e.stopPropagation()}>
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
      </CardActions>
    </CardContainer>
  );
};

export default MemberCard;
