import styled from 'styled-components';

export const Wrapper = styled.ul`
  display: grid;
  gap: 25px;
  grid-template-columns: repeat(5, 1fr);
`;

export const FavouriteImage = styled.img`
  height: 400px;
  max-width: 300px;
`;

export const Items = styled.ul`
  position: relative;
`;

export const Relative = styled.div`
  top: 0;
  right: 0;
  position: absolute;
`;
