import { BookmarkSimpleIcon } from '@phosphor-icons/react';
import { useDispatch, useSelector } from 'react-redux';
import { getFavourites } from '../../../../redux/selectors';
import {
  addToFavourite,
  deleteFromFavourite,
} from '../../../../redux/books/favouritesSlice';
import * as SC from './FavouriteButton.styled';

export const FavouriteButton = ({ id }) => {
  const favourites = useSelector(getFavourites);
  const dispatch = useDispatch();

  const handleClick = (id: string) => {
    if (favourites.books.includes(id)) {
      dispatch(deleteFromFavourite(id));
    } else {
      dispatch(addToFavourite(id));
    }
  };

  return (
    <SC.FavouriteButton onClick={() => handleClick(id)}>
      {!favourites.books.includes(id) ? (
        <BookmarkSimpleIcon size={25} />
      ) : (
        <BookmarkSimpleIcon size={25} color="#fdbf0f" weight="fill" />
      )}
    </SC.FavouriteButton>
  );
};
