import { useSelector } from 'react-redux';
import { useAuthSelector } from '../../../hooks/useAuthSelector';
import { getBookInBasket, getFavourites } from '../../../redux/selectors';
import * as SC from '../Navigation.styled';
import {
  BookmarkSimpleIcon,
  ShoppingCartSimpleIcon,
} from '@phosphor-icons/react';

export const MenuNav = () => {
  const { books } = useSelector(getFavourites);
  const { isLogged } = useAuthSelector();
  const booksBasket = useSelector(getBookInBasket);

  return (
    <SC.NavWrapper>
      <SC.NavItems>
        {isLogged && (
          <SC.NavigationLink to="favorites">
            <SC.SpanWrapper>
              <BookmarkSimpleIcon size={32} />
              {books.length > 0 && <span>{books.length}</span>}
            </SC.SpanWrapper>
          </SC.NavigationLink>
        )}
      </SC.NavItems>

      <SC.NavItems>
        <SC.NavigationLink to="basket">
          <SC.SpanWrapper>
            <ShoppingCartSimpleIcon size={32} />
            {booksBasket.length > 0 && <span>{booksBasket.length}</span>}
          </SC.SpanWrapper>
        </SC.NavigationLink>
      </SC.NavItems>
    </SC.NavWrapper>
  );
};
