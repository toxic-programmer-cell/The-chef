import axios, { AxiosError, AxiosInstance } from 'axios';
import { Platform } from 'react-native';
import { getToken, clearSession } from '../storage/secureStorage';

const getDefaultBaseUrl = (): string => {

  if (process.env.EXPO_PUBLIC_API_BASE_URL) {
    return process.env.EXPO_PUBLIC_API_BASE_URL;
  }
  if (Platform.OS === 'web') {
    return 'http://127.0.0.1:5000/api';
  }
  return 'http://10.0.2.2:5000/api';
};

console.log("ENV:", process.env.EXPO_PUBLIC_API_BASE_URL);
console.log("Resolved Base URL:", getDefaultBaseUrl());

export const apiClient: AxiosInstance = axios.create({
  baseURL: getDefaultBaseUrl(),
  timeout: 10000,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

// Request interceptor: dynamically attach JWT authorization token if available
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error fetching token for Axios request interceptor:', error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);


// Response interceptor: user-friendly error formatting and automatic 401 handling
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string; errors?: Record<string, string[]> }>) => {
    let errorMessage = 'An unexpected error occurred. Please try again.';

    if (error.code === 'ECONNABORTED') {
      errorMessage = 'Connection timed out. Please check your network or backend server.';
    } else if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      if (data && data.message) {
        errorMessage = data.message;
      } else if (status === 400) {
        errorMessage = 'Invalid request parameters.';
      } else if (status === 401) {
        errorMessage = 'Invalid email or password. Please try again.';
        const isLoginRequest = error.config?.url?.includes('/auth/login');
        if (!isLoginRequest) {
          await clearSession();
        }
      } else if (status === 403) {
        errorMessage = 'You do not have permission to perform this action.';
      } else if (status === 404) {
        errorMessage = 'Requested API endpoint not found.';
      } else if (status === 422) {
        errorMessage = 'Validation error. Please verify input fields.';
      } else if (status >= 500) {
        errorMessage = 'Server error. Please try again later.';
      }
    } else if (error.request) {
      const targetUrl = apiClient.defaults.baseURL || 'http://192.168.1.14:5000/api';
      errorMessage = `Unable to connect to backend server (${targetUrl}). Please check network or backend server.`;
    }

    console.log('API Base URL:', apiClient.defaults.baseURL);
    console.log('ENV:', process.env.EXPO_PUBLIC_API_BASE_URL);

    return Promise.reject(new Error(errorMessage));
  }

);
