import { Link } from 'react-router-dom';
import type { BestSellersProps } from '../../models/Books';
import { Container } from '../shared/ui/Container/Container';
import { Title } from '../shared/ui/Title/Title.styled';
import * as SC from './BestSellers.styled';

export const BestSellers = ({ results }: BestSellersProps) => {
  const randomBooks = [...results].sort(() => 0.5 - Math.random()).slice(0, 5);

  return (
    <SC.BestSellerSection>
      <Container>
        <Title>Trending Books</Title>

        <SC.BestSellerList>
          {randomBooks.map((book) => (
            <Link to={`/search/${book.title}`} key={book._id}>
              <SC.BestSellerImage src={book.book_image} alt={book.title} />
            </Link>
          ))}
        </SC.BestSellerList>
      </Container>
    </SC.BestSellerSection>
  );
};
