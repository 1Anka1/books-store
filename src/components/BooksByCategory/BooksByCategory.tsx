import { useCallback } from 'react';
import { getBooksByCategory } from '../../api/booksCategory-api';
import { useDataAPI } from '../../hooks/useDataAPI';
import * as SC from './BooksByCategory.styled.ts';
import { Container } from '../shared/ui/Container/Container.tsx';
import { FavouriteButton } from '../shared/ui/FavouriteButton/FavouriteButton.tsx';
import { useNavigate } from 'react-router-dom';
import { BasketButton } from '../shared/ui/BasketButton/BasketButton.tsx';

export const BooksByCategory = ({ category }) => {
  const getBooks = useCallback(getBooksByCategory, []);
  const { results, isLoading } = useDataAPI(getBooks, category);
  const navigate = useNavigate();

  console.log(results);

  return (
    <SC.BooksSection>
      <Container>
        <SC.BooksList>
          {!isLoading &&
            results?.map(
              ({ _id, book_image, description, price, title, qty }) => (
                <li key={_id}>
                  <SC.BooksBox
                    onClick={() => navigate(`/book/${title}`)}
                    key={_id}
                  >
                    <SC.BooksListLink>
                      <SC.BooksImage src={book_image} alt={title} />
                    </SC.BooksListLink>
                    <SC.BooksActionDescription>
                      <SC.BooksDescription>{description}</SC.BooksDescription>
                    </SC.BooksActionDescription>
                  </SC.BooksBox>
                  <SC.BooksWrapper>
                    <SC.PriceWrapper>${price}.00</SC.PriceWrapper>
                    <FavouriteButton
                      id={_id}
                      title={title}
                      book_image={book_image}
                      description={description}
                      price={price}
                    />
                  </SC.BooksWrapper>
                  <BasketButton
                    id={_id}
                    title={title}
                    book_image={book_image}
                    description={description}
                    price={price}
                    qty={qty}
                    count={1}
                    variant="main"
                  />
                </li>
              )
            )}
        </SC.BooksList>
      </Container>
    </SC.BooksSection>
  );
};
