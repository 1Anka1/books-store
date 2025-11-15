import { useForm } from 'react-hook-form';

export const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = (data) => {
    console.log('Form data:', data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '300px',
        gap: '12px',
      }}
    >
      <h2>Register</h2>

      <input
        {...register('username', { required: 'Username is required' })}
        placeholder="Username"
      />
      {errors.username && (
        <p style={{ color: 'red' }}>{errors.username.message}</p>
      )}

      <input
        {...register('email', { required: 'Email is required' })}
        placeholder="Email"
        type="email"
      />
      {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}

      <input
        {...register('password', {
          required: 'Password is required',
          minLength: { value: 6, message: 'At least 6 characters' },
        })}
        placeholder="Password"
        type="password"
      />
      {errors.password && (
        <p style={{ color: 'red' }}>{errors.password.message}</p>
      )}

      <button type="submit">Submit</button>
    </form>
  );
};
