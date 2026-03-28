import styled from 'styled-components';

export const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  width: 100%;
`;

export const FieldLabel = styled.label`
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.gmColorTextLabel};

  span.required {
    color: ${({ theme }) => theme.colors.gmColorStatusDangerText};
    margin-left: 0.25rem;
  }
`;

export const FieldError = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gmColorStatusDangerText};
  margin: 0;
`;

export const FieldHint = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  margin: 0;
`;
