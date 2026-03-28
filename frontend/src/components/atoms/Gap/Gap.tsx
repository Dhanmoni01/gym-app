import React from 'react';
import { StyledGap } from './Gap.styled';
import type { GapProps } from './Gap.types';

const Gap: React.FC<GapProps> = ({ size = 16, axis = 'vertical' }) => {
  const sizeStr = typeof size === 'number' ? `${size}px` : size;
  return <StyledGap $size={sizeStr} $axis={axis} aria-hidden="true" />;
};

export default Gap;
