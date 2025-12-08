import { NavLink } from 'react-router-dom';
import { MenuNav } from './MenuNav/MenuNav';
import * as SC from './Navigation.styled';
import { AuthNav } from './AuthNav/AuthNav';
import { UserMenu } from './UserMenu/UserMenu';
import { useAuthSelector } from '../../hooks/useAuthSelector';

export const Navigation = () => {
  const { isLogged } = useAuthSelector();

  return (
    <SC.NavBar>
      <NavLink to="/">
        <img src="/image/logo.png" alt="Logo" />
      </NavLink>

      <SC.NavList>
        <MenuNav />
        {isLogged ? <UserMenu /> : <AuthNav />}
      </SC.NavList>
    </SC.NavBar>
  );
};
