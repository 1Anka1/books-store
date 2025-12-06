import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 40px;
`;

export const Form = styled.form`
  display: grid;
  gap: 18px;
  width: 400px;
  text-align: center;
`;

export const Input = styled.input`
  flex-grow: 1;
  padding: 10px 20px;
  border: 2px solid var(--grey-color);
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

export const InputWrapper = styled.div`
  display: grid;
  gap: 10px;
`;

export const InputMessage = styled.p`
  color: var(--warning-color);
`;

export const Button = styled.button`
  background-color: var(--first-primary-color);
  color: var(--light-color);
  border: 2px solid var(--grey-color);
  border-radius: 350px;
  padding: 14px;
  font-size: 20px;
  cursor: pointer;

  transition: color 250ms var(--timing-function),
    background-color 250ms var(--timing-function);

  &:hover {
    color: var(--first-primary-color);
    background-color: var(--hover-color);
  }
`;

export const SwitchWrapper = styled.div`
  p {
    font-size: 14px;
    color: var(--grey-color);
  }

  a {
    color: var(--second-primary-color);
    font-weight: 600;
  }

  a:hover {
    text-decoration: underline;
  }
`;
