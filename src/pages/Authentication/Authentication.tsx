import { AuthForm } from '../../components/AuthForm/AuthForm';
import { Container } from '../../components/shared/ui/Container/Container.styled';

export const Authentication = ({ mode }) => {
  return (
    <Container>
      <AuthForm mode={mode} />
    </Container>
  );
};
