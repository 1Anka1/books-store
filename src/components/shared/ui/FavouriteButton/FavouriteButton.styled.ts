import styled from 'styled-components';

export const FavouriteButton = styled.button`
  padding: 5px 12px;
  cursor: pointer;
  background-color: var(--light-color);
  color: var(--grey-color);
  border: 2px solid var(--dark-color);
  border-radius: 20px;

  &:hover {
    color: var(--first-primary-color);
    transition: color 250ms var(--timing-function);
  }
`;
