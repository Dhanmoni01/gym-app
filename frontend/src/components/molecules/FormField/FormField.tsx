import React from 'react';
import { FieldError, FieldHint, FieldLabel, FieldWrapper } from './FormField.styled';
import type { FormFieldProps } from './FormField.types';

const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  hint,
  required,
  children,
  htmlFor,
}) => {
  return (
    <FieldWrapper>
      {label && (
        <FieldLabel htmlFor={htmlFor}>
          {label}
          {required && <span className="required" aria-hidden="true">*</span>}
        </FieldLabel>
      )}
      {children}
      {error && <FieldError role="alert">{error}</FieldError>}
      {hint && !error && <FieldHint>{hint}</FieldHint>}
    </FieldWrapper>
  );
};

export default FormField;
