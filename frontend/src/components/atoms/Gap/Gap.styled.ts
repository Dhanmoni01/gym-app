import styled from 'styled-components';

export const StyledGap = styled.span<{ $size: string; $axis: 'horizontal' | 'vertical' }>`
  display: block;
  width: ${({ $axis, $size }) => ($axis === 'horizontal' ? $size : '1px')};
  height: ${({ $axis, $size }) => ($axis === 'vertical' ? $size : '1px')};
  flex-shrink: 0;
`;
