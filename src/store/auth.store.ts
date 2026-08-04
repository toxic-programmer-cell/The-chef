import { create } from 'zustand';
import { authService } from '../services/auth.service';
import { LoginCredentials, User } from '../types/auth';

interface AuthStoreState {
  isAuthenticated: boolean;
  currentUser: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;

  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthStoreState>((set) => ({
  isAuthenticated: false,
  currentUser: null,
  token: null,
  isLoading: true,
  error: null,

  login: async (credentials: LoginCredentials) => {
    set({ error: null });
    try {
      const { user, token } = await authService.login(credentials);
      set({
        isAuthenticated: true,
        currentUser: user,
        token: token,
        isLoading: false,
        error: null,
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'Invalid email or password. Please try again.';
      set({
        isAuthenticated: false,
        currentUser: null,
        token: null,
        isLoading: false,
        error: errorMessage,
      });
      throw new Error(errorMessage);
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await authService.logout();
    } catch (err) {
      console.error('Error during logout:', err);
    } finally {
      set({
        isAuthenticated: false,
        currentUser: null,
        token: null,
        isLoading: false,
        error: null,
      });
    }
  },

  restoreSession: async () => {
    set({ isLoading: true, error: null });
    try {
      const session = await authService.restoreSession();
      if (session) {
        set({
          isAuthenticated: true,
          currentUser: session.user,
          token: session.token,
          isLoading: false,
        });
      } else {
        set({
          isAuthenticated: false,
          currentUser: null,
          token: null,
          isLoading: false,
        });
      }
    } catch (err) {
      console.error('Failed to restore session:', err);
      set({
        isAuthenticated: false,
        currentUser: null,
        token: null,
        isLoading: false,
      });
    }
  },

  clearError: () => set({ error: null }),
}));
