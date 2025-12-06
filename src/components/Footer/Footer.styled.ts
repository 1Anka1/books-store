import styled from 'styled-components';

export const Footer = styled.footer`
  position: relative;
  width: 100%;
  height: 30vh;
  display: flex;
  justify-content: center;
  align-items: center;

  overflow: hidden;
  padding-top: 40px;
`;

export const FooterFrame = styled.img`
  position: absolute;
  bottom: 0;
  width: 100%;
  height: auto;
  max-height: 30vh;
  transform: rotate(180deg);
  opacity: 0.9;
  pointer-events: none;
`;

export const Center = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  z-index: 2;
`;

export const FooterTopLine = styled.div`
  width: 80%;
  border-top: 2px dotted #6d6d6d;
`;

export const FooterContent = styled.div`
  width: 80%;
  display: flex;
  justify-content: space-between;

  font-size: 18px;
  color: var(--dark-color);

  @media (max-width: 480px) {
    flex-direction: column;
    text-align: center;
    gap: 6px;
  }
`;

export const List = styled.ul`
  display: flex;
  align-items: center;
  gap: 18px;
`;

export const ListItems = styled.li`
  padding: 6px;
  border-radius: 50%;
  background-color: var(--light-color);
  border: 2px solid var(--dark-color);

  box-shadow: 0 6px 0 -1px var(--second-primary-color);
  transition: 0.2s;

  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    transform: translateY(2px);
    box-shadow: 0 3px 0 -1px var(--second-primary-color);
  }
`;
