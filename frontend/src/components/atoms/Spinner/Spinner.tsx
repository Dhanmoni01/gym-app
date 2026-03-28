import React from 'react';
import { SpinnerRing } from './Spinner.styled';
import type { SpinnerProps } from './Spinner.types';

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', color, label = 'Loading…' }) => {
  return (
    <SpinnerRing
      $size={size}
      $color={color}
      role="status"
      aria-label={label}
    />
  );
};

export default Spinner;
