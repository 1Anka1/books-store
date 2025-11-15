import { FolderIcon } from '@phosphor-icons/react';
import { Container } from '../shared/ui/Container/Container';
import { Title } from '../shared/ui/Title/Title.styled';
import { Section } from '../shared/ui/Container/Container.styled';
import * as SC from './Categories.styled';
import { useCallback, useState } from 'react';
import { useDataAPI } from '../../hooks/useDataAPI';
import { getAllDataBooks } from '../../api/bookData-api';

export const Categories = ({ getAllCategories }) => {
  const [showAll, setShowAll] = useState(false);
  const getCategories = useCallback(getAllDataBooks, []);
  const { results, isLoading } = useDataAPI(getCategories, 'categories');

  const showCategoryBook = (value) => {
    getAllCategories(value);
  };

  const toggleCategories = () => {
    setShowAll((prev) => !prev);
  };

  const visibleCategories = showAll ? results : results.slice(0, 9);

  return (
    <Section>
      <Container>
        <SC.Wrapper>
          <FolderIcon size={32} />
          <Title>Categories</Title>
          <img alt="Categories" src="/image/bookshell.png" width="250px" />
        </SC.Wrapper>

        <SC.ListItems>
          {visibleCategories.map(({ category, encode, id }) => (
            <SC.Items onClick={() => showCategoryBook(encode)} key={id}>
              {category}
            </SC.Items>
          ))}
        </SC.ListItems>
        <SC.WrapperButton>
          {results.length > 9 && (
            <SC.ButtonToggle type="button" onClick={toggleCategories}>
              {showAll ? 'Show Less' : 'Show More'}
            </SC.ButtonToggle>
          )}
        </SC.WrapperButton>
      </Container>
    </Section>
  );
};
