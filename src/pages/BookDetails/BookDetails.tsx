import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useDataAPI } from '../../hooks/useDataAPI';
import { getBooksBySearch } from '../../api/booksBySearch';
import {
  Container,
  Section,
} from '../../components/shared/ui/Container/Container.styled';
import { BookItemDetails } from '../../components/BookItemDetails/BookItemDetails';

export const BookDetails = () => {
  const { query } = useParams();
  const getAllBooksBySearch = useCallback(getBooksBySearch, []);
  const { results } = useDataAPI(getAllBooksBySearch, query);

  return (
    <Section>
      <Container>
        {results.map(
          ({ _id, book_image, title, author, description, price, qty }) => (
            <BookItemDetails
              _id={_id}
              book_image={book_image}
              title={title}
              author={author}
              description={description}
              price={price}
              qty={qty}
              key={_id}
            />
          )
        )}
      </Container>
    </Section>
  );
};
