import * as SC from './BookItemDetails.styled';

import { MinusCircleIcon, PlusCircleIcon } from '@phosphor-icons/react';
import { BasketButton } from '../shared/ui/BasketButton/BasketButton';
import { useReducer, useState } from 'react';
import { FavouriteButton } from '../shared/ui/FavouriteButton/FavouriteButton';
import ModalSideBar from '../shared/ui/ModalSideBar/ModalSideBar';
import { useDispatch } from 'react-redux';
import { addToBasket } from '../../redux/books/basketSlice';

export const BookItemDetails = ({
  _id,
  book_image,
  title,
  author,
  description,
  price,
  qty,
  category,
  otherFormats,
}) => {
  const reducer = (state, action) => {
    switch (action.type) {
      case 'increment':
        return { count: state.count + 1 };

      case 'decrement':
        return { count: Math.max(1, state.count - 1) };

      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, { count: 1 });
  const [isOpenModal, setIsOpenModal] = useState(false);
  const dispatchAdd = useDispatch();

  const handleBuyNow = () => {
    dispatchAdd(
      addToBasket({
        _id,
        book_image,
        description,
        price,
        title,
        count: state.count,
      })
    );

    setIsOpenModal(true);
  };

  const closeModal = () => {
    setIsOpenModal(false);
  };
  // useEffect(() => {
  //   document.body.style.overflow = isOpenModal ? 'hidden' : 'auto';
  // }, [isOpenModal]);

  return (
    <>
      <SC.BookItemDetailsWrapper key={_id}>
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

          <SC.DashedWrapper>
            <SC.Paragraf>Author(a): {author}</SC.Paragraf>
            <p>Category: {category}</p>
          </SC.DashedWrapper>

          <SC.DashedWrapper>
            <SC.Paragraf>Description:</SC.Paragraf>
            {description === 'No description'
              ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus.'
              : description}
          </SC.DashedWrapper>

          <SC.CountWrapper>
            <SC.DashedWrapper>Available qty: {qty}</SC.DashedWrapper>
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
              variant="main"
            />
            <SC.BuyNowButton type="button" onClick={handleBuyNow}>
              Buy Now
            </SC.BuyNowButton>
          </SC.FlexWrapper>
        </SC.ContentWrapper>
      </SC.BookItemDetailsWrapper>

      {otherFormats?.length > 0 && (
        <div>
          <SC.Title>Other formats:</SC.Title>
          <SC.OtherFormatsWrapper>
            {otherFormats.map((item) => (
              <SC.OtherFormatItem key={item._id}>
                <SC.Image src={item.book_image} alt="Book Cover" />
                <p>{item.category}</p>
                <SC.FlexWrapper>
                  <SC.Price>${item.price}</SC.Price>
                  <BasketButton
                    id={item._id}
                    title={item.title}
                    book_image={item.book_image}
                    description={item.description}
                    price={item.price}
                    count={state.count}
                    qty={item.qty}
                  />
                </SC.FlexWrapper>
              </SC.OtherFormatItem>
            ))}
          </SC.OtherFormatsWrapper>
        </div>
      )}
      {isOpenModal && <ModalSideBar closeModal={closeModal}>Open</ModalSideBar>}
    </>
  );
};
