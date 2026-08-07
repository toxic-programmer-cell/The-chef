import { loginApi, getMeApi } from '../api/auth.api';
import { saveToken, saveUser, getToken, getUser, clearSession } from '../storage/secureStorage';
import { LoginCredentials, User } from '../types/auth';

export const authService = {
  /**
   * Logs in with email & password, persists token & user securely, and returns session payload.
   */
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    const response = await loginApi(credentials);
    const token = response.token || response.data?.token;
    const user = response.user || response.data?.user;

    if (!token) {
      throw new Error(response.message || 'Login failed. Please check credentials.');
    }

    await saveToken(token);
    if (user) {
      await saveUser(user);
    }

    return {
      user: user || { id: '', email: credentials.email, name: '', role: 'CHEF' },
      token,
    };
  },

  /**
   * Restores user session from SecureStore. Validates token with backend /auth/me if available.
   */
  async restoreSession(): Promise<{ user: User; token: string } | null> {
    const token = await getToken();
    if (!token) {
      return null;
    }

    // Try retrieving cached local user first
    const cachedUser = await getUser();

    try {
      // Validate token with backend /auth/me
      const meResponse = await getMeApi();
      if (meResponse.success && meResponse.data) {
        await saveUser(meResponse.data);
        return { user: meResponse.data, token };
      }
    } catch (error) {
      console.log('Unable to verify token with /auth/me, utilizing cached session if valid:', error);
      if (cachedUser) {
        return { user: cachedUser, token };
      }
    }

    if (cachedUser) {
      return { user: cachedUser, token };
    }

    // If no user information available, clear session
    await clearSession();
    return null;
  },

  /**
   * Clears token and user info from SecureStore.
   */
  async logout(): Promise<void> {
    await clearSession();
  },
};
