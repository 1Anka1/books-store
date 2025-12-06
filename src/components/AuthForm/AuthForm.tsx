import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import * as SC from './AuthForm.styled';
import { Title } from '../shared/ui/Title/Title.styled';
import { Link } from 'react-router-dom';
import { login, registration } from '../../redux/auth/authOperations';

export const AuthForm = ({ mode }: { mode: 'login' | 'register' }) => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async ({ email, name, password }) => {
    if (mode === 'register') {
      dispatch(registration({ email, name, password }));
    }

    if (mode === 'login') {
      dispatch(login({ email, password }));
    }
    reset();
  };

  return (
    <SC.Wrapper>
      <SC.Form onSubmit={handleSubmit(onSubmit)}>
        <Title>{mode === 'register' ? 'Register' : 'Login'}</Title>
        {mode === 'register' && (
          <SC.InputWrapper>
            <SC.Input
              {...register('name', { required: 'Name is required' })}
              placeholder="Name"
            />
            <SC.InputMessage>{errors.name?.message}</SC.InputMessage>
          </SC.InputWrapper>
        )}
        <SC.InputWrapper>
          <SC.Input
            {...register('email', { required: 'Email is required' })}
            placeholder="Email"
            type="email"
          />
          <SC.InputMessage>{errors.email?.message}</SC.InputMessage>
        </SC.InputWrapper>
        <SC.InputWrapper>
          <SC.Input
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'At least 6 characters' },
            })}
            placeholder="Password"
            type="password"
          />
          <SC.InputMessage>{errors.password?.message}</SC.InputMessage>
        </SC.InputWrapper>
        <SC.Button type="submit">
          {mode === 'register' ? 'Sign Up' : 'Sign In'}
        </SC.Button>

        <SC.SwitchWrapper>
          {mode === 'login' ? (
            <p>
              Don't have an account? <Link to="/auth/register">Sign Up</Link>
            </p>
          ) : (
            <p>
              Already have an account? <Link to="/auth/login">Log In</Link>
            </p>
          )}
        </SC.SwitchWrapper>
      </SC.Form>
    </SC.Wrapper>
  );
};
