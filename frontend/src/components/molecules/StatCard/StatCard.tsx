import React from 'react';
import {
  CardChange,
  CardHeader,
  CardIcon,
  CardTitle,
  CardValue,
  CardWrapper,
  SkeletonPulse,
} from './StatCard.styled';
import type { StatCardProps } from './StatCard.types';

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeLabel,
  icon,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <CardWrapper>
        <SkeletonPulse style={{ height: '0.875rem', width: '60%' }} />
        <SkeletonPulse style={{ height: '2rem', width: '40%' }} />
        <SkeletonPulse style={{ height: '0.75rem', width: '50%' }} />
      </CardWrapper>
    );
  }

  return (
    <CardWrapper>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {icon && <CardIcon aria-hidden="true">{icon}</CardIcon>}
      </CardHeader>
      <CardValue>{value}</CardValue>
      {change !== undefined && (
        <CardChange $positive={change >= 0}>
          {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
          {changeLabel && ` ${changeLabel}`}
        </CardChange>
      )}
    </CardWrapper>
  );
};

export default StatCard;
