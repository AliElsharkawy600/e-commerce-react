import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import LoginForm from '../components/admin/LoginForm.jsx';
import { useAuth } from '../hooks/useAuth.js';

function Login() {
  const { isAuthenticated, login, error, clearError, getCredentials } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  if (isAuthenticated) {
    const redirectTo = location.state?.from?.pathname || '/admin';
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (values) => {
    await login(values);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <div className="relative hidden w-full max-w-xl flex-1 items-center justify-center overflow-hidden bg-primary lg:flex">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 opacity-90" />
        <div className="relative z-10 flex flex-col gap-6 p-12 text-white">
          <ShieldCheck className="h-12 w-12" />
          <h1 className="text-3xl font-semibold">Secure admin access</h1>
          <p className="text-sm text-blue-100">
            Manage your product catalog with confidence using built-in authentication and real-time updates.
          </p>
          <div className="rounded-2xl bg-white/10 p-4 text-sm text-blue-100">
            <p className="font-semibold">Demo credentials</p>
            <p>Username: {getCredentials().username}</p>
            <p>Password: {getCredentials().password}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-12">
        <LoginForm onSubmit={handleSubmit} error={error} clearError={clearError} />
      </div>
    </div>
  );
}

export default Login;
