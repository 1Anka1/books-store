import { MagnifyingGlassIcon } from '@phosphor-icons/react';
import { BinocularsIcon } from '@phosphor-icons/react';
import * as SC from './SearchForm.styled';

import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export const SearchForm = () => {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/search/${search}`);
    setSearch('');
  };

  return (
    <SC.SearchForm onSubmit={handleSubmit}>
      <SC.SearchInputWrapper>
        <SC.SearchInput
          placeholder="Type the name of book or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <SC.SearchIconWrapper>
          <MagnifyingGlassIcon size={20} />
        </SC.SearchIconWrapper>
      </SC.SearchInputWrapper>

      <SC.SearchButton type="submit">
        Explore
        <BinocularsIcon size={35} />
      </SC.SearchButton>
    </SC.SearchForm>
  );
};
