import React from 'react';
import { StyledIcon } from './Icon.styled';
import type { IconProps } from './Icon.types';

/**
 * Icon component — wraps any icon library (e.g. lucide-react, react-icons).
 * Pass the icon name as a string (when using an icon registry) or render
 * the icon as a child for inline SVGs.
 *
 * Usage: <Icon name="users" size="md" />
 */
const Icon: React.FC<IconProps> = ({ name, size = 'md', color, label, children, ...rest }) => {
  return (
    <StyledIcon
      $size={size}
      $color={color}
      role={label ? 'img' : 'presentation'}
      aria-label={label}
      aria-hidden={!label}
      data-icon={name}
      {...rest}
    >
      {children ?? <span className={`icon-${name}`} />}
    </StyledIcon>
  );
};

export default Icon;
