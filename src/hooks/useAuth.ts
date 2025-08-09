'use client';

import { useContext } from 'react';
import { AuthContext } from '@/components/AuthProvider';

export function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    // Return safe defaults when context is unavailable
    return {
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: async () => ({ success: false, error: 'Auth context not available' }),
      register: async () => ({ success: false, error: 'Auth context not available' }),
      logout: () => {},
      updateProfile: async () => ({ success: false, error: 'Auth context not available' })
    };
  }
  
  return context;
}