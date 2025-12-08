import { useSelector } from 'react-redux';
import { Container } from '../../components/shared/ui/Container/Container.styled';
import { getBookInBasket } from '../../redux/selectors';

export const Basket = () => {
  const book = useSelector(getBookInBasket);
  console.log(book);

  return <Container>{book.length}</Container>;
};
