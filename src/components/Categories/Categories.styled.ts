import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const WrapperButton = styled.div`
  display: flex;
  justify-content: center;
`;
export const ListItems = styled.ul`
  display: grid;
  gap: 50px;
  margin: 40px 0px;
  grid-template-columns: repeat(3, 1fr);
`;

export const Items = styled.li`
  border: 2px solid var(--dark-color);
  border-radius: 10px;
  padding: 25px;
  text-align: center;
  box-shadow: 12px 10px 0px -1px var(--hover-color);
  font-weight: 700;
  font-size: 20px;
  cursor: pointer;
  transition: transform 250ms var(--timing-function),
    box-shadow 250ms var(--timing-function);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0px 0px 0px 0px var(--hover-color);
  }

  &:active {
    transform: translateY(0px);
    box-shadow: inset 0px 0px 4px rgba(0, 0, 0, 0.2);
  }
`;

export const ButtonToggle = styled.button`
  cursor: pointer;
  border: 2px solid var(--dark-color);
  border-radius: 10px;
  padding: 12px 24px;
  background-color: var(--hover-color);
  color: var(--light-color);
  font-weight: 700;
  font-size: 18px;
  box-shadow: 7px 6px 0px -1px var(--hover-color);
  transition: transform 250ms var(--timing-function),
    box-shadow 250ms var(--timing-function),
    background-color 250ms var(--timing-function),
    color 250ms var(--timing-function);

  &:hover {
    transform: translateX(5px) translateY(5px);
    box-shadow: 0px 0px 0px 0px var(--hover-color);
    background-color: var(--light-color);
    color: var(--hover-color);
  }

  &:active {
    transform: translateY(-2px);
    box-shadow: inset 0px 0px 5px rgba(0, 0, 0, 0.3);
  }
`;
