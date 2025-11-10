import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore.js';

export function useAuth() {
  const { isAuthenticated, login, logout, error, clearError, getCredentials } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = useCallback(
    (data) => {
      const success = login(data);
      if (success) {
        navigate('/admin', { replace: true });
      }
      return success;
    },
    [login, navigate],
  );

  const handleLogout = useCallback(() => {
    logout();
    navigate('/login', { replace: true });
  }, [logout, navigate]);

  return {
    isAuthenticated,
    login: handleLogin,
    logout: handleLogout,
    error,
    clearError,
    getCredentials,
  };
}
