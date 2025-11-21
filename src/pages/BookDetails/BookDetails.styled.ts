import styled from 'styled-components';

export const BookDetailsWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 150px;
`;

export const ContentWrapper = styled.div`
  width: 500px;
  display: flex;
  flex-direction: column;
  gap: 45px;
`;

export const Title = styled.h2`
  font-size: 36px;
  font-weight: 500;
`;

export const TitleWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
`;

export const Image = styled.img`
  border-radius: 12px;
  height: 300px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15), 0 10px 12px rgba(0, 0, 0, 0.1),
    4px 4px 0 rgba(0, 0, 0, 0.05);
  transition: transform 0.25s var(--timing-function),
    box-shadow 0.25s var(--timing-function);
`;
