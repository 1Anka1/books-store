import { BeatLoader } from 'react-spinners';
import * as SC from './Loader.styled';

export const Loader = () => {
  return (
    <SC.Overlay>
      <BeatLoader size={20} color="var(--first-primary-color)" />
    </SC.Overlay>
  );
};
