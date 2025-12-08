import * as SC from './BookItemDetails.styled';

import { MinusCircleIcon, PlusCircleIcon } from '@phosphor-icons/react';
import { BasketButton } from '../shared/ui/BasketButton/BasketButton';
import { useReducer } from 'react';
import { FavouriteButton } from '../shared/ui/FavouriteButton/FavouriteButton';

export const BookItemDetails = ({
  _id,
  book_image,
  title,
  author,
  description,
  price,
  qty,
}) => {
  const reducer = (state, action) => {
    switch (action.type) {
      case 'increment':
        return {
          count: state.count + 1,
        };

      case 'decrement':
        return {
          count: state.count + 1,
        };

      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, { count: 1 });

  return (
    <SC.BookDetailsWrapper key={_id}>
      <SC.Image src={book_image} alt="Book Cover" />
      <SC.ContentWrapper>
        <SC.TitleWrapper>
          <SC.Title>{title}</SC.Title>
          <FavouriteButton
            id={_id}
            title={title}
            book_image={book_image}
            description={description}
            price={price}
          />
        </SC.TitleWrapper>
        <SC.DashedWrapper>Author(a): {author}</SC.DashedWrapper>
        <SC.DashedWrapper>
          {description === 'No description'
            ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus.'
            : description}
        </SC.DashedWrapper>

        <SC.CountWrapper>
          <p>Available qty: {qty}</p>
          <SC.Price>${price},00</SC.Price>

          <SC.CountWrapper>
            <SC.CountButton
              onClick={() => dispatch({ type: 'decrement' })}
              disabled={state.count === 1}
            >
              <MinusCircleIcon size={25} color="#878282" />
            </SC.CountButton>

            <SC.CountBox>
              {state.count?.toString().padStart(2, '0')}
            </SC.CountBox>

            <SC.CountButton
              onClick={() => dispatch({ type: 'increment' })}
              disabled={state.count >= qty}
            >
              <PlusCircleIcon size={25} color="#878282" />
            </SC.CountButton>
          </SC.CountWrapper>
        </SC.CountWrapper>

        <SC.FlexWrapper>
          <BasketButton
            id={_id}
            title={title}
            book_image={book_image}
            description={description}
            price={price}
            count={state.count}
            qty={qty}
          />
          <SC.BuyNowButton type="button"> Buy Now</SC.BuyNowButton>
        </SC.FlexWrapper>
      </SC.ContentWrapper>
    </SC.BookDetailsWrapper>
  );
};
