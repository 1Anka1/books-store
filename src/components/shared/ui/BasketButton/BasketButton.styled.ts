import styled from 'styled-components';

export const BasketWrapper = styled.button`
  width: ${({ $variant }) => ($variant ? '100%' : '66px')};
  padding: 5px;
  font-size: 20px;
  cursor: pointer;
  background-color: var(--light-color);
  color: var(--grey-color);
  border: 2px solid var(--dark-color);
  border-radius: 20px;
  color: var(--dark-color);
  background-color: var(--first-primary-color);

  &:hover {
    color: var(--light-color);
    transition: color 250ms var(--timing-function);
  }
`;
