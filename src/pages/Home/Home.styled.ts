import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const HomeSection = styled.section`
  padding-top: 10px;
  animation: ${fadeIn} 0.3s var(--timing-function) ease-in;
`;

export const HomeFrame = styled.img`
  position: absolute;
  width: 100%;
  max-height: 55vh;
  top: 0;
  z-index: -1;
`;

export const FrameWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 72vh;
  overflow: hidden;
  display: flex;
  align-items: center;

  @media (max-width: 1024px) {
    height: 60vh;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    height: auto;
    padding-bottom: 40px;
  }
`;

export const HomeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 85px;
  margin-bottom: 35px;

  @media (max-width: 1024px) {
    margin-top: 60px;
  }

  @media (max-width: 768px) {
    align-items: center;
    margin-top: 40px;
    margin-bottom: 25px;
    text-align: center;
  }
`;

export const Title = styled.h1`
  max-width: 650px;
  font-size: 65px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: var(--dark-color);
  margin: 0;

  @media (max-width: 1024px) {
    font-size: 48px;
    max-width: 500px;
  }

  @media (max-width: 768px) {
    font-size: 32px;
    line-height: 1.2;
    max-width: 100%;
  }
`;

export const HomeParagraf = styled.p`
  font-size: 18px;
  color: var(--grey-color);

  @media (max-width: 1024px) {
    font-size: 16px;
  }

  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 1.5;
    max-width: 90%;
  }
`;

export const HomeBooks = styled.img`
  position: absolute;
  width: 60%;
  right: -150px;
  object-fit: contain;

  @media (max-width: 1024px) {
    width: 70%;
    right: -60px;
  }

  @media (max-width: 768px) {
    position: static;
    width: 85%;
    margin-top: 30px;
    display: block;
  }
`;
