import styled from 'styled-components';
import { Section } from '../shared/ui/Container/Container.styled';

export const BestSellerSection = styled(Section)`
  text-align: center;
`;

export const BestSellerList = styled.ul`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 30px;
  padding: 60px 90px;
  border: 1px dashed var(--dark-color);
  border-radius: 20px;
  margin: 30px 0;
`;

export const BestSellerImage = styled.img`
  border-radius: 12px;
  height: 300px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15), 0 10px 12px rgba(0, 0, 0, 0.1),
    4px 4px 0 rgba(0, 0, 0, 0.05);
  transition: transform 0.25s var(--timing-function),
    box-shadow 0.25s var(--timing-function);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2), 0 14px 18px rgba(0, 0, 0, 0.15),
      6px 6px 0 rgba(0, 0, 0, 0.08);
  }
`;
