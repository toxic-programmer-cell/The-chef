import { apiClient } from './client';
import { AuthResponse, LoginCredentials, User } from '../types/auth';

/**
 * Sends login credentials to the backend endpoint POST /chef/auth/login.
 */
export const loginApi = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/chef/auth/login', credentials);
  return response.data;
};

/**
 * Fetches current authenticated user details from GET /auth/me.
 */
export const getMeApi = async (): Promise<{ success: boolean; data: User }> => {
  const response = await apiClient.get<{ success: boolean; data: User }>('/auth/me');
  return response.data;
};

export interface ChefProfileResponse {
  success?: boolean;
  name?: string;
  avatarUrl?: string;
  avatar_url?: string;
  data?: {
    name?: string;
    avatarUrl?: string;
    avatar_url?: string;
  };
}

/**
 * Fetches current authenticated chef profile details from GET /chef/profile.
 */
export const getChefProfileApi = async (): Promise<ChefProfileResponse> => {
  const response = await apiClient.get<ChefProfileResponse>('/chef/profile');
  return response.data;
};
