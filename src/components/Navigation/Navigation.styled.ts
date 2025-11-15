import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

export const NavWrapper = styled.div`
  display: flex;
  margin-top: 50px;
  justify-content: space-between;
`;

export const LogoWrapper = styled.div``;

export const LinkWrapper = styled.div`
  display: flex;
  gap: 25px;
`;

export const NavigationLink = styled(NavLink)`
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
