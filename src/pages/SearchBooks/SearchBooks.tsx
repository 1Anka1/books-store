import { useCallback } from 'react';
import { getBooksBySearch } from '../../api/booksBySearch';
import { useDataAPI } from '../../hooks/useDataAPI';
import { useParams } from 'react-router-dom';
import { Container } from '../../components/shared/ui/Container/Container.styled';
import * as SC from './SearchBooks.styled';
import { Section } from '../../components/shared/ui/Container/Container.styled';
export const SearchBooks = () => {
  //usesearchparams for sorting and filters

  const { query } = useParams();

  const getAllBooksBySearch = useCallback(getBooksBySearch, []);
  const { results, isLoading } = useDataAPI(getAllBooksBySearch, query);

  console.log('results', results);

  return (
    <Section>
      <Container>
        <SC.SearchDetailsWrapper>
          Search Books
          {results.map(({ book_image }) => (
            <img src={book_image} alt="Book Cover" />
          ))}
        </SC.SearchDetailsWrapper>
      </Container>
    </Section>
  );
};
