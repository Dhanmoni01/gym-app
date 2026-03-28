import React from 'react';
import { ChipRemoveButton, StyledChip } from './Chip.styled';
import type { ChipProps } from './Chip.types';

const Chip: React.FC<ChipProps> = ({
  label,
  variant = 'filled',
  onRemove,
  icon,
  active = false,
  ...rest
}) => {
  return (
    <StyledChip $variant={variant} $active={active} {...rest}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {label}
      {onRemove && (
        <ChipRemoveButton
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          aria-label={`Remove ${label}`}
          type="button"
        >
          ×
        </ChipRemoveButton>
      )}
    </StyledChip>
  );
};

export default Chip;
