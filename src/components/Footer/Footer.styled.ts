import styled from 'styled-components';

export const Footer = styled.footer`
  position: relative;
  width: 100%;
  height: 35vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
`;

export const FooterTopLine = styled.div`
  width: 80%;
  border-top: 2px dotted #6d6d6d;
  margin-bottom: 30px;
  z-index: 2;
`;

export const FooterFrame = styled.img`
  position: absolute;
  width: 100%;
  max-height: 35vh;
  bottom: 0;
  z-index: 0;
  transform: rotate(180deg);
`;

export const List = styled.ul`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 25px;
`;

export const FooterContent = styled.div`
  width: 80%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 1;
  font-size: 20px;
`;

export const ListItems = styled.li`
  padding: 5px 10px;
  border: 2px solid var(--dark-color);
  border-radius: 50%;
  background-color: var(--light-color);
  box-shadow: 0 8px 0 -1px var(--second-primary-color);
  transition: all 0.2s var(--timing-function);

  &:hover {
    transform: translateY(3px);
    box-shadow: 0px 3px 0 -1px var(--second-primary-color);
  }
`;
