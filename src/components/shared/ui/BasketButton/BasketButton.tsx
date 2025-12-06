import { ShoppingCartSimpleIcon } from '@phosphor-icons/react';
import * as SC from './BasketButton.styled';
import { useDispatch, useSelector } from 'react-redux';
import { getBookBasket } from '../../../../redux/selectors';
import { useEffect, useState } from 'react';
import { addToBasket } from '../../../../redux/books/basketSlice';

interface Iprops {
  id: string;
  book_image: string;
  description: string;
  price: string;
  title: string;
}

export const BasketButton = ({
  id,
  book_image,
  description,
  price,
  title,
}: Iprops) => {
  const basketBook = useSelector(getBookBasket);
  const dispatch = useDispatch();
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const inBasket = basketBook.find((book) => book.id === id);
    if (inBasket) {
      setIsAdded(true);
    }
  }, [basketBook, id]);

  const handelAddToClick = () => {
    dispatch(
      addToBasket({ id, book_image, description, price, title, count: 1 })
    );
  };

  return (
    <SC.BasketWrapper
      type="button"
      onClick={handelAddToClick}
      disabled={isAdded}
    >
      <ShoppingCartSimpleIcon size={32} />
    </SC.BasketWrapper>
  );
};
