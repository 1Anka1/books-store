import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

export const NavBar = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 30px 0;
`;

export const NavList = styled.ul`
  display: flex;
  align-items: center;
  gap: 25px;
`;

export const NavItems = styled.li``;

export const NavWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 25px;
`;

export const LinkWrapper = styled.div`
  display: flex;
  gap: 25px;
`;

export const NavigationLink = styled(NavLink)`
  cursor: pointer;

  color: var(--dark-color);

  &:hover {
    color: var(--first-primary-color);
    transition: color 250ms var(--timing-function);
  }
`;

export const SpanWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const UserName = styled.p`
  letter-spacing: 3px;
`;

export const LogOutButton = styled.button`
  height: 40px;
  padding: 2px 20px;
  cursor: pointer;
  color: var(--second-primary-color);
  background-color: var(--light-color);
  border-radius: 35px;
  border-style: none;
  box-shadow: 9px 7px 0px var(--grey-color);

  transition: transform 250ms var(--timing-function),
    box-shadow 250ms var(--timing-function);

  &:hover {
    transform: translate(5px, 4px);
    box-shadow: 4px 3px 0px var(--grey-color);
  }
`;
