import { NavLink } from 'react-router-dom';
import * as SC from './Navigation.styled';
import {
  BookmarkSimpleIcon,
  UserIcon,
  ShoppingCartSimpleIcon,
} from '@phosphor-icons/react';
import { getBookBasket, getFavourites } from '../../redux/selectors';
import { useSelector } from 'react-redux';
import { useAuthSelector } from '../../hooks/useAuthSelector';

export const Navigation = () => {
  const { books } = useSelector(getFavourites);
  const { isLogged } = useAuthSelector();
  const booksBasket = useSelector(getBookBasket);

  return (
    <SC.NavWrapper>
      <SC.LogoWrapper>
        <NavLink to="/">
          <img src="/image/logo.png" alt="Logo" />
        </NavLink>
      </SC.LogoWrapper>

      <SC.LinkWrapper>
        {isLogged && (
          <SC.NavigationLink to="favorites">
            <SC.SpanWrapper>
              <BookmarkSimpleIcon size={32} />
              {books.length > 0 && <span>{books.length}</span>}
            </SC.SpanWrapper>
          </SC.NavigationLink>
        )}

        <SC.NavigationLink to="basket">
          <ShoppingCartSimpleIcon size={32} />
          {booksBasket.length > 0 && <span>{booksBasket.length}</span>}
        </SC.NavigationLink>
        <SC.NavigationLink to="auth/register">
          <UserIcon size={32} />
        </SC.NavigationLink>
      </SC.LinkWrapper>
    </SC.NavWrapper>
  );
};
