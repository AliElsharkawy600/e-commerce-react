import { create } from 'zustand';

const AUTH_KEY = 'shop_admin_auth';
const credentials = { username: 'admin', password: 'admin123' };

const getStoredAuth = () => {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem(AUTH_KEY);
    return saved === 'true';
  } catch (error) {
    console.error('Failed to read auth state', error);
    return false;
  }
};

const persistAuth = (isAuthenticated) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(AUTH_KEY, isAuthenticated ? 'true' : 'false');
  } catch (error) {
    console.error('Failed to persist auth state', error);
  }
};

export const useAuthStore = create((set, get) => ({
  isAuthenticated: getStoredAuth(),
  error: null,
  login: ({ username, password }) => {
    const normalizedUsername = username?.trim() ?? '';
    const normalizedPassword = password?.trim() ?? '';
    if (
      normalizedUsername.toLowerCase() === credentials.username.toLowerCase() &&
      normalizedPassword === credentials.password
    ) {
      persistAuth(true);
      set({ isAuthenticated: true, error: null });
      return true;
    }
    set({ error: 'Invalid credentials', isAuthenticated: false });
    persistAuth(false);
    return false;
  },
  logout: () => {
    persistAuth(false);
    set({ isAuthenticated: false, error: null });
  },
  clearError: () => set({ error: null }),
  getCredentials: () => credentials,
}));
