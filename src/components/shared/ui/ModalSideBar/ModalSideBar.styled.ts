import styled from 'styled-components';

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 100;
`;

export const Inner = styled.div`
  position: fixed;
  top: 0;
  right: 0;

  width: 420px;
  max-width: 100%;
  height: 100vh;

  padding: 40px 32px;
  background-color: var(--light-color);

  border-radius: 0;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.2);

  animation: slideIn 0.3s ease-out;

  @keyframes slideIn {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
    }
  }
`;

export const CloseBtn = styled.button`
  position: absolute;
  top: 15px;
  right: 20px;
  font-size: 28px;
  padding: 4px 10px;
  background-color: var(--accent-red-color);
  border: none;
  border-radius: 10px;
  cursor: pointer;

  color: var(--dark-color);
  transition: color 350ms var(--timing-function),
    background-color 350ms var(--timing-function);

  &:hover {
    background-color: var(--background-color);
    color: var(--accent-red-color);
  }
`;
