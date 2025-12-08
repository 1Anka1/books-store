import { UserIcon } from '@phosphor-icons/react';
import * as SC from '../Navigation.styled';

export const AuthNav = () => {
  return (
    <SC.NavWrapper>
      <SC.NavItems>
        <SC.NavigationLink to="auth/register">
          register
          <UserIcon size={32} />
        </SC.NavigationLink>
      </SC.NavItems>

      <SC.NavItems>
        <SC.NavigationLink to="auth/login">
          login
          <UserIcon size={32} />
        </SC.NavigationLink>
      </SC.NavItems>
    </SC.NavWrapper>
  );
};
