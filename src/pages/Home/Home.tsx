import { useCallback, useState } from 'react';
import { BestSellers } from '../../components/BestSellers/BestSellers.tsx';
import { Categories } from '../../components/Categories/Categories.tsx';
import { Container } from '../../components/shared/ui/Container/Container.styled.ts';
import { Loader } from '../../components/shared/ui/Loader/Loader.tsx';
import { SearchForm } from '../../components/shared/ui/SearchForm/SearchForm.tsx';
import { useDataAPI } from '../../hooks/useDataAPI.tsx';
import * as SC from './Home.styled.ts';
import { getAllDataBooks } from '../../api/bookData-api.ts';
import { BooksByCategory } from '../../components/BooksByCategory/BooksByCategory.tsx';

export const Home = () => {
  const [category, setCategory] = useState('');
  const getBooks = useCallback(getAllDataBooks, []);
  const { results, isLoading } = useDataAPI(getBooks, 'books');

  if (isLoading) {
    return <Loader />;
  }

  if (!results.length) return;

  const getAllCategories = (value: string) => {
    setCategory(value);
  };

  return (
    <SC.HomeSection>
      <SC.HomeFrame src="/image/vector.png" />
      <SC.FrameWrapper>
        <Container>
          <SC.HomeWrapper>
            <SC.Title>What book you looking for?</SC.Title>
            <SC.HomeParagraf>
              Explore our catalog and find your next read.
            </SC.HomeParagraf>
          </SC.HomeWrapper>
          <SearchForm />
        </Container>
        <SC.HomeBooks src="/image/books.png" />
      </SC.FrameWrapper>
      <BestSellers results={results} />
      <Categories getAllCategories={getAllCategories} />
      <BooksByCategory category={category} />
    </SC.HomeSection>
  );
};
