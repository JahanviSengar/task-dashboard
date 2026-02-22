'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { authApi } from '@/services/api';

export interface User {
  _id: string;
  email: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (data: { email: string; password: string }) => Promise<{ token: string }>;
  register: (data: { name?: string; email: string; password: string }) => Promise<{ token: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      authApi
        .getProfile()
        .then((res) => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('token');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = (data: { email: string; password: string }) => {
    return authApi.login(data).then((res) => {
      localStorage.setItem('token', res.data.token);
      setUser({ _id: res.data._id, email: res.data.email, name: res.data.name });
      return res.data;
    });
  };

  const register = (data: { name?: string; email: string; password: string }) => {
    return authApi.signup(data).then((res) => {
      localStorage.setItem('token', res.data.token);
      setUser({ _id: res.data._id, email: res.data.email, name: res.data.name });
      return res.data;
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

