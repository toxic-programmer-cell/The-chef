import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { User } from '../types/auth';

const TOKEN_KEY = 'auth_jwt_token';
const USER_KEY = 'auth_user_data';

/**
 * Checks if SecureStore is available on the current device platform.
 */
const isSecureStoreAvailable = async (): Promise<boolean> => {
  if (Platform.OS === 'web') {
    return false;
  }
  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
};

/**
 * Securely saves the JWT token using Expo SecureStore.
 */
export const saveToken = async (token: string): Promise<void> => {
  try {
    const available = await isSecureStoreAvailable();
    if (available) {
      await SecureStore.setItemAsync(TOKEN_KEY, token);
    } else if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(TOKEN_KEY, token);
    }
  } catch (error) {
    console.error('Error saving JWT token to secure storage:', error);
    throw error;
  }
};

/**
 * Retrieves the stored JWT token from Expo SecureStore.
 */
export const getToken = async (): Promise<string | null> => {
  try {
    const available = await isSecureStoreAvailable();
    if (available) {
      return await SecureStore.getItemAsync(TOKEN_KEY);
    } else if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(TOKEN_KEY);
    }
    return null;
  } catch (error) {
    console.error('Error retrieving JWT token from secure storage:', error);
    return null;
  }
};

/**
 * Removes the stored JWT token from Expo SecureStore.
 */
export const removeToken = async (): Promise<void> => {
  try {
    const available = await isSecureStoreAvailable();
    if (available) {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
    } else if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(TOKEN_KEY);
    }
  } catch (error) {
    console.error('Error removing JWT token from secure storage:', error);
  }
};

/**
 * Saves user details securely alongside the session.
 */
export const saveUser = async (user: User): Promise<void> => {
  try {
    const jsonStr = JSON.stringify(user);
    const available = await isSecureStoreAvailable();
    if (available) {
      await SecureStore.setItemAsync(USER_KEY, jsonStr);
    } else if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(USER_KEY, jsonStr);
    }
  } catch (error) {
    console.error('Error saving user data to secure storage:', error);
  }
};

/**
 * Retrieves stored user details.
 */
export const getUser = async (): Promise<User | null> => {
  try {
    const available = await isSecureStoreAvailable();
    let jsonStr: string | null = null;
    if (available) {
      jsonStr = await SecureStore.getItemAsync(USER_KEY);
    } else if (typeof window !== 'undefined' && window.localStorage) {
      jsonStr = window.localStorage.getItem(USER_KEY);
    }
    return jsonStr ? (JSON.parse(jsonStr) as User) : null;
  } catch (error) {
    console.error('Error retrieving user data from secure storage:', error);
    return null;
  }
};

/**
 * Removes stored user details.
 */
export const removeUser = async (): Promise<void> => {
  try {
    const available = await isSecureStoreAvailable();
    if (available) {
      await SecureStore.deleteItemAsync(USER_KEY);
    } else if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(USER_KEY);
    }
  } catch (error) {
    console.error('Error removing user data from secure storage:', error);
  }
};

/**
 * Clears both JWT token and user session data.
 */
export const clearSession = async (): Promise<void> => {
  await Promise.all([removeToken(), removeUser()]);
};
