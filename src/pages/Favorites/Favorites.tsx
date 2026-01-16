import { useSelector } from 'react-redux';
import { Container } from '../../components/shared/ui/Container/Container.styled';
import { getFavourites } from '../../redux/selectors';
import * as SC from './Favorites.styled';
import { FavouriteButton } from '../../components/shared/ui/FavouriteButton/FavouriteButton';

export const Favorites = () => {
  const { books } = useSelector(getFavourites);

  return (
    <Container>
      <SC.Wrapper>
        {books.length === 0 ? (
          <p>Sorry there are no favourite book. Please add.</p>
        ) : (
          books.map(({ id, book_image, title, description, price }) => (
            <SC.Items key={id}>
              <SC.FavouriteImage src={book_image} alt={title} />
              <SC.Relative>
                <FavouriteButton
                  id={id}
                  title={title}
                  book_image={book_image}
                  description={description}
                  price={price}
                />
              </SC.Relative>
            </SC.Items>
          ))
        )}
      </SC.Wrapper>
    </Container>
  );
};
