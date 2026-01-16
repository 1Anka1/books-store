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

  const mainBook = results?.[0];
  const otherFormats = results?.slice(1) ?? [];

  return (
    <Section>
      <Container>
        {mainBook && (
          <BookItemDetails
            _id={mainBook._id}
            book_image={mainBook.book_image}
            title={mainBook.title}
            author={mainBook.author}
            description={mainBook.description}
            price={mainBook.price}
            qty={mainBook.qty}
            category={mainBook.category}
            otherFormats={otherFormats}
          />
        )}
      </Container>
    </Section>
  );
};
