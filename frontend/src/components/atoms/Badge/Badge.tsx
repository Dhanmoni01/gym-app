import React from 'react';
import { BadgeDot, StyledBadge } from './Badge.styled';
import type { BadgeProps } from './Badge.types';

const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  size = 'md',
  dot = false,
  children,
  ...rest
}) => {
  return (
    <StyledBadge $variant={variant} $size={size} {...rest}>
      {dot && <BadgeDot $variant={variant} aria-hidden="true" />}
      {children}
    </StyledBadge>
  );
};

export default Badge;
