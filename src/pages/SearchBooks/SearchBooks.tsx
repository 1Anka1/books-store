import { useCallback } from 'react';
import { getBooksBySearch } from '../../api/booksBySearch';
import { useDataAPI } from '../../hooks/useDataAPI';
import { useParams } from 'react-router-dom';

export const SearchBooks = () => {
  // const { query } = useParams();
  //usesearchparams
  const { query } = useParams();

  const getAllBooksBySearch = useCallback(getBooksBySearch, []);
  const { results, isLoading } = useDataAPI(getAllBooksBySearch, query);

  console.log('results', results);

  return <div>SearchBooks</div>;
};
