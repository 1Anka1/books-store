import styled from 'styled-components';
import { Section } from '../shared/ui/Container/Container.styled';
import { Link } from 'react-router-dom';

export const BooksSection = styled(Section)`
  text-align: center;
`;

export const BooksList = styled.ul`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 30px;
  justify-items: center;
  margin-bottom: 30px;
`;

export const BooksListLink = styled(Link)`
  display: block;
  height: 100%;
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  transition: box-shadow 250ms var(--timing-function),
    transform 250ms var(--timing-function);

  &:hover,
  &:focus-visible {
    transform: translateY(0);
  }
`;

export const BooksActionDescription = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  padding: 60px 24px;
  background-color: var(--hover-color);
  color: var(--light-color);
  opacity: 0.9;
  transform: translateY(100%);
  transition: transform 500ms var(--timing-function),
    opacity 500ms var(--timing-function);
  pointer-events: none;
`;

export const BooksBox = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 12px;

  &:hover ${BooksActionDescription}, &:focus-within ${BooksActionDescription} {
    transform: translateY(0);
    pointer-events: auto;
  }
`;

export const BooksImage = styled.img`
  height: 320px;
  min-width: 220px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15), 0 10px 12px rgba(0, 0, 0, 0.1),
    4px 4px 0 rgba(0, 0, 0, 0.05);
`;

export const BooksDescription = styled.p`
  font-size: 16px;
  font-weight: 500;
`;

export const BooksWrapper = styled.div`
  display: flex;
  gap: 15px;
  padding: 15px 0 10px;
`;

export const BookCategoryButton = styled.button`
  width: 100%;
  padding: 5px;
  font-size: 20px;
  cursor: pointer;
  background-color: var(--light-color);
  color: var(--grey-color);
  border: 2px solid var(--dark-color);
  border-radius: 20px;
  color: var(--dark-color);
  background-color: var(--first-primary-color);

  &:hover {
    color: var(--light-color);
    transition: color 250ms var(--timing-function);
  }
`;

export const PriceWrapper = styled.div`
  border: 2px solid var(--dark-color);
  border-radius: 20px;
  padding: 10px;

  width: 100%;
`;
