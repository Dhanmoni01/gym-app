import styled from 'styled-components';

export const FormWrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const FormSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const SectionTitle = styled.h4`
  font-size: 0.9375rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  margin: 0;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderDivider};
`;

export const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding-top: 0.5rem;
`;

export const StyledSelect = styled.select`
  height: 2.5rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundInput};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderInput};
  border-radius: ${({ theme }) => theme.radius.input};
  padding: 0 1rem;
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  font-size: 0.9375rem;
  outline: none;
  width: 100%;
  cursor: pointer;

  &:focus { border-color: ${({ theme }) => theme.colors.gmColorBorderFocus}; }
  option { background: ${({ theme }) => theme.colors.gmColorBackgroundInput}; }
`;
