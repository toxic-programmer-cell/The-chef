import React, { createContext, useEffect, ReactNode } from 'react';
import { useAuthStore } from '../store/auth.store';
import { AuthContextType } from '../types/auth';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const {
    isAuthenticated,
    currentUser,
    token,
    isLoading,
    error,
    login,
    logout,
    restoreSession,
    fetchProfile,
    clearError,
  } = useAuthStore();

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const value: AuthContextType = {
    isAuthenticated,
    currentUser,
    token,
    isLoading,
    error,
    login,
    logout,
    restoreSession,
    fetchProfile,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
