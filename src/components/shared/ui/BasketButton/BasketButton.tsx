import { ShoppingCartSimpleIcon } from '@phosphor-icons/react';
import * as SC from './BasketButton.styled';
import { useDispatch, useSelector } from 'react-redux';
import { getBookInBasket } from '../../../../redux/selectors';
import { addToBasket } from '../../../../redux/books/basketSlice';

interface Iprops {
  id: string;
  book_image: string;
  description: string;
  price: string;
  title: string;
  qty: number;
  count: number;
}

export const BasketButton = ({
  id,
  book_image,
  description,
  price,
  title,
  qty,
  count,
  variant,
}: Iprops) => {
  const dispatch = useDispatch();

  const basketBooks = useSelector(getBookInBasket);
  const isAdded = basketBooks.some((b) => b.id === id);

  const handelAddToClick = () => {
    dispatch(
      addToBasket({
        id,
        book_image,
        description,
        price,
        title,
        count,
      })
    );
  };
  return (
    <SC.BasketWrapper
      type="button"
      onClick={handelAddToClick}
      disabled={isAdded && count >= qty}
      $variant={variant}
    >
      <ShoppingCartSimpleIcon size={32} />
    </SC.BasketWrapper>
  );
};
