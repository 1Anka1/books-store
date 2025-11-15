import styled from 'styled-components';

export const SearchForm = styled.form`
  display: flex;
  flex-direction: column;
  width: 610px;
  height: 45px;
`;

export const SearchInputWrapper = styled.div`
  display: flex;
  align-items: center;
  position: relative;
`;

export const SearchInput = styled.input`
  flex-grow: 1;
  padding: 10px 20px;
  border: 2px solid var(--dark-color);
  border-radius: 50px;
  font-size: 15px;
  font-family: var(--primary-font);
  box-shadow: 8px 10px 0px -1px var(--first-primary-color);

  &:focus,
  &:hover {
    outline: none;
    border: 2px solid var(--first-primary-color);
    transition: border 350ms var(--timing-function),
      outline 350ms var(--timing-function);
  }
`;

export const SearchIconWrapper = styled.span`
  position: absolute;
  bottom: 5px;
  right: 15px;
`;

export const SearchButton = styled.button`
  width: 130px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 10px 15px;
  color: var(--dark-color);
  font-family: var(--primary-font);
  font-size: 15px;
  border-radius: 10px;
  border: none;
  background-color: var(--first-primary-color);
  cursor: pointer;
  margin-top: 35px;
  transition: all 350ms var(--timing-function);
  box-shadow: inset 0 1px 2px rgba(255, 249, 230, 0.8),
    0 4px 6px rgba(200, 150, 0, 0.35);

  &:hover {
    transform: translateY(2px);
    box-shadow: inset 0 1px 1px rgba(255, 249, 230, 0.7),
      0 2px 3px rgba(200, 150, 0, 0.3);
  }

  &:active {
    transform: translateY(4px);
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2),
      inset 0 -1px 2px rgba(255, 249, 230, 0.6);
  }
`;
