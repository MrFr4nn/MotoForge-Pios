// src/hooks/useAuth.js
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  // Budući da smo u Provideru koristili {{ ...state }}, 
  // podaci su sada direktno u contextu
  return {
    user: context.user,
    token: context.token,
    isLoading: context.isLoading,
    isAuthenticated: context.isAuthenticated,
    error: context.error,
    login: context.login,
    logout: context.logout
  };
}

export default useAuth;