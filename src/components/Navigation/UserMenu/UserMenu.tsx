import * as SC from '../Navigation.styled';
import { logout } from '../../../redux/auth/authOperations';
import { useDispatch } from 'react-redux';
import { SignOutIcon } from '@phosphor-icons/react';

export const UserMenu = () => {
  const dispatch = useDispatch();

  const handleLogOut = () => {
    dispatch(logout());
  };

  return (
    <SC.NavWrapper>
      <SC.NavItems>
        <SC.LogOutButton type="submit" onClick={() => handleLogOut()}>
          <SignOutIcon size={25} />
        </SC.LogOutButton>
      </SC.NavItems>
    </SC.NavWrapper>
  );
};
