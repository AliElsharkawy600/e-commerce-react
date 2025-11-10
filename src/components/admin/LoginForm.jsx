import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import Button from '../common/Button.jsx';
import Input from '../common/Input.jsx';

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

function LoginForm({ onSubmit, error, clearError, loading }) {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  useEffect(() => {
    if (!error) return undefined;
    const timer = setTimeout(() => clearError?.(), 4000);
    return () => clearTimeout(timer);
  }, [error, clearError]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-lg"
    >
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Admin Login</h1>
        <p className="text-sm text-slate-500">Sign in to manage your product catalog.</p>
      </div>
      <Input
        label="Username"
        id="username"
        autoComplete="username"
        {...register('username')}
        error={errors.username?.message}
      />
      <div className="relative">
        <Input
          label="Password"
          id="password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          {...register('password')}
          error={errors.password?.message}
        />
        <button
          type="button"
          className="absolute bottom-2 right-3 rounded-full p-1 text-slate-400 transition hover:text-slate-600"
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" className="w-full" disabled={isSubmitting || loading}>
        {isSubmitting || loading ? 'Signing in...' : 'Sign in'}
      </Button>
      <p className="text-center text-xs text-slate-400">Use admin / admin123</p>
    </form>
  );
}

LoginForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  error: PropTypes.string,
  clearError: PropTypes.func,
  loading: PropTypes.bool,
};

LoginForm.defaultProps = {
  error: null,
  clearError: undefined,
  loading: false,
};

export default LoginForm;
