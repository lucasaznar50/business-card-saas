import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { apiClient } from '../api/client';
import client from '../api/client';
import { User, AuthResponse } from '../types';
import * as SecureStore from 'expo-secure-store';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = await SecureStore.getItemAsync('auth_token');
      if (token) {
        await apiClient.setToken(token);
        await refreshUser();
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshUser = async () => {
    try {
      const response = await client.get('/auth/me');
      setUser(response.data.data);
    } catch (error) {
      console.error('Failed to refresh user:', error);
      await logout();
    }
  };

  const login = async (email: string, password: string) => {
    const response = await client.post<{ success: boolean; data: AuthResponse }>('/auth/login', {
      email,
      password,
    });

    const { user: userData, token } = response.data.data;
    await apiClient.setToken(token);
    setUser(userData);
  };

  const register = async (name: string, email: string, password: string) => {
    const response = await client.post<{ success: boolean; data: AuthResponse }>('/auth/register', {
      name,
      email,
      password,
    });

    const { user: userData, token } = response.data.data;
    await apiClient.setToken(token);
    setUser(userData);
  };

  const logout = async () => {
    await apiClient.removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

