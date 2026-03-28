import React from 'react';
import { Badge } from '@Components/atoms/Badge';
import { Button } from '@Components/atoms/Button';
import {
  CardWrapper,
  MetaItem,
  PlanActions,
  PlanDescription,
  PlanMeta,
  PlanTitle,
} from './PlanCard.styled';
import type { PlanCardProps } from './PlanCard.types';

const difficultyVariant = {
  beginner: 'success',
  intermediate: 'info',
  advanced: 'warning',
  elite: 'danger',
} as const;

const PlanCard: React.FC<PlanCardProps> = ({ plan, onView, onAssign }) => {
  return (
    <CardWrapper onClick={() => onView?.(plan.id)}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
        <PlanTitle>{plan.name}</PlanTitle>
        <Badge variant={difficultyVariant[plan.difficulty]} size="sm">
          {plan.difficulty}
        </Badge>
      </div>
      <PlanDescription>{plan.description}</PlanDescription>
      <PlanMeta>
        <MetaItem>📅 {plan.durationWeeks} weeks</MetaItem>
        <MetaItem>🏋️ {plan.daysPerWeek}x / week</MetaItem>
        <MetaItem>👥 {plan.assignedMemberIds.length} members</MetaItem>
      </PlanMeta>
      <PlanActions onClick={(e) => e.stopPropagation()}>
        <Button variant="secondary" size="sm" onClick={() => onView?.(plan.id)}>
          View
        </Button>
        {onAssign && (
          <Button variant="primary" size="sm" onClick={() => onAssign(plan.id)}>
            Assign
          </Button>
        )}
      </PlanActions>
    </CardWrapper>
  );
};

export default PlanCard;
