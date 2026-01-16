import styled from 'styled-components';

export const BookItemDetailsWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 50px;
  margin-bottom: 50px;
`;

export const ContentWrapper = styled.div`
  width: 500px;
  display: flex;
  flex-direction: column;
  gap: 30px;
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
  max-height: 450px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15), 0 10px 12px rgba(0, 0, 0, 0.1),
    4px 4px 0 rgba(0, 0, 0, 0.05);
  transition: transform 0.25s var(--timing-function),
    box-shadow 0.25s var(--timing-function);
`;

export const DashedWrapper = styled.div`
  font-size: 14px;
  color: var(--grey-color);
  border: 2px black dashed;
  border-radius: 20px;
  padding: 25px;
  box-shadow: 10px 12px 0px -1px var(--grey-color);
`;

export const Paragraf = styled.p`
  margin-bottom: 10px;
`;

export const Price = styled.p`
  font-size: 36px;
  color: var(--hover-color);
  font-weight: 500;
`;

export const FlexWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
`;

export const BuyNowButton = styled.button`
  width: 100%;
  padding: 12px;
  font-size: 20px;
  cursor: pointer;
  background-color: var(--hover-color);
  color: var(--grey-color);
  border: 2px solid var(--dark-color);
  border-radius: 20px;
  color: var(--grey-color);
`;

export const CountButton = styled.button`
  border: none;
  background: transparent;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CountBox = styled.div`
  width: 48px;
  height: 32px;
  border: 1px solid #878282;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
`;

export const CountWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const OtherFormatItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const OtherFormatsWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 40px;
  justify-items: center;
  margin: 40px 0 40px 0px;
`;
