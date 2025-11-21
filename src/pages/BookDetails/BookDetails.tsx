import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useDataAPI } from '../../hooks/useDataAPI';
import { getBooksBySearch } from '../../api/booksBySearch';
import { Section } from '../../components/shared/ui/Container/Container.styled';
import { Container } from '../../components/shared/ui/Container/Container';
import * as SC from './BookDetails.styled';
import { FavouriteButton } from '../../components/shared/ui/FavouriteButton/FavouriteButton';

export const BookDetails = () => {
  const { query } = useParams();

  const getAllBooksBySearch = useCallback(getBooksBySearch, []);
  const { results, isLoading } = useDataAPI(getAllBooksBySearch, query);

  console.log('results', results);

  return (
    <Section>
      <Container>
        {results.map(
          ({ _id, book_image, title, author, description, price }) => (
            <SC.BookDetailsWrapper key={_id}>
              <SC.Image src={book_image} alt="Book Cover" />
              <SC.ContentWrapper>
                <SC.TitleWrapper>
                  <SC.Title>{title}</SC.Title>
                  <FavouriteButton id={_id} />
                </SC.TitleWrapper>
                <p>Author (a): {author}</p>
                <p>{description}</p>
                <p>${price},00</p>
              </SC.ContentWrapper>
            </SC.BookDetailsWrapper>
          )
        )}
      </Container>
    </Section>
  );
};
