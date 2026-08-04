import axios, { AxiosError, AxiosInstance } from 'axios';
import { Platform } from 'react-native';

const getDefaultBaseUrl = (): string => {
  if (process.env.EXPO_PUBLIC_API_BASE_URL) {
    return process.env.EXPO_PUBLIC_API_BASE_URL;
  }
  return 'http://10.202.101.123:5000/api';
};

export const apiClient: AxiosInstance = axios.create({
  baseURL: getDefaultBaseUrl(),
  timeout: 15000,
  headers: {
    'Accept': 'application/json',
  },
});


apiClient.interceptors.request.use(
  async (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; errors?: Record<string, string[]> }>) => {
    let errorMessage = 'An unexpected error occurred. Please try again.';

    if (error.code === 'ECONNABORTED') {
      errorMessage = 'Connection timed out. Please check your internet connection.';
    } else if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      if (data && data.message) {
        errorMessage = data.message;
      } else if (status === 400) {
        errorMessage = 'Invalid request parameters.';
      } else if (status === 401) {
        errorMessage = 'Session expired. Please sign in again.';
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
      errorMessage = 'Unable to connect to server. Please verify network or backend server.';
    }

    return Promise.reject(new Error(errorMessage));
  }
);
