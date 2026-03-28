import React from 'react';
import {
  Adornment,
  InputContainer,
  InputError,
  InputHint,
  InputLabel,
  InputWrapper,
  StyledInput,
} from './Input.styled';
import type { InputProps } from './Input.types';

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      size = 'md',
      leftAdornment,
      rightAdornment,
      isFullWidth = true,
      id,
      ...rest
    },
    ref
  ) => {
    const inputId = id ?? `input-${Math.random().toString(36).slice(2, 7)}`;

    return (
      <InputWrapper $isFullWidth={isFullWidth}>
        {label && <InputLabel htmlFor={inputId}>{label}</InputLabel>}
        <InputContainer $hasError={!!error} $size={size}>
          {leftAdornment && <Adornment>{leftAdornment}</Adornment>}
          <StyledInput ref={ref} id={inputId} $size={size} {...rest} />
          {rightAdornment && <Adornment>{rightAdornment}</Adornment>}
        </InputContainer>
        {error && <InputError role="alert">{error}</InputError>}
        {hint && !error && <InputHint>{hint}</InputHint>}
      </InputWrapper>
    );
  }
);

Input.displayName = 'Input';

export default Input;
