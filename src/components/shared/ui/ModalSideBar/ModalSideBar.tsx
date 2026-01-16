import { CaretLeftIcon } from '@phosphor-icons/react';
import * as SC from './ModalSideBar.styled';

export default function ModalSideBar({ children, closeModal }) {
  const closeOnClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  return (
    <SC.Overlay onClick={closeOnClick}>
      <SC.Inner>
        <SC.CloseBtn onClick={closeModal}>
          <CaretLeftIcon size={32} />
        </SC.CloseBtn>
        {children}
      </SC.Inner>
    </SC.Overlay>
  );
}
