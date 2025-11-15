import { Navigation } from '../Navigation/Navigation';
import { Container } from '../shared/ui/Container/Container';
import * as SC from './Header.styled';

export const Header = () => {
  return (
    <SC.Header>
      <Container>
        <Navigation />
      </Container>
    </SC.Header>
  );
};
