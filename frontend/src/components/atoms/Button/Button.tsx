import React from 'react';
import { ButtonSpinner, StyledButton } from './Button.styled';
import type { ButtonProps } from './Button.types';

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      isFullWidth = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...rest
    },
    ref
  ) => {
    return (
      <StyledButton
        ref={ref}
        $variant={variant}
        $size={size}
        $isFullWidth={isFullWidth}
        $isLoading={isLoading}
        disabled={disabled || isLoading}
        {...rest}
      >
        {isLoading ? (
          <ButtonSpinner aria-hidden="true" />
        ) : (
          leftIcon && <span aria-hidden="true">{leftIcon}</span>
        )}
        {children}
        {!isLoading && rightIcon && <span aria-hidden="true">{rightIcon}</span>}
      </StyledButton>
    );
  }
);

Button.displayName = 'Button';

export default Button;
