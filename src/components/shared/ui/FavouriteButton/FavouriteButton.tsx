import { BookmarkSimpleIcon } from '@phosphor-icons/react';
import { useDispatch, useSelector } from 'react-redux';
import { getFavourites } from '../../../../redux/selectors';
import {
  addToFavourite,
  deleteFromFavourite,
} from '../../../../redux/books/favouritesSlice';
import * as SC from './FavouriteButton.styled';
interface Iprops {
  id: string;
  book_image: string;
  description: string;
  price: string;
  title: string;
}

export const FavouriteButton = ({
  id,
  book_image,
  description,
  price,
  title,
}: Iprops) => {
  const favourites = useSelector(getFavourites);
  const dispatch = useDispatch();
  const isMarked = favourites.books.some((book) => book.id === id);

  const handleClick = () => {
    if (isMarked) {
      dispatch(deleteFromFavourite(id));
    } else {
      dispatch(addToFavourite({ id, book_image, description, price, title }));
    }
  };

  return (
    <SC.FavouriteButton onClick={handleClick}>
      {isMarked ? (
        <BookmarkSimpleIcon size={25} color="#fdbf0f" weight="fill" />
      ) : (
        <BookmarkSimpleIcon size={25} />
      )}
    </SC.FavouriteButton>
  );
};

// const [isMarked, setIsMarked] = useState(false);
// useEffect(() => {
//   if (favourites.books.find((book) => book.id === id)) {
//     setIsMarked(true);
//   }
// }, [favourites, id]);
