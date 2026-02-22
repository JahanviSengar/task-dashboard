'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '@/services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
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

  const login = (data) => {
    return authApi.login(data).then((res) => {
      localStorage.setItem('token', res.data.token);
      setUser({ _id: res.data._id, email: res.data.email, name: res.data.name });
      return res.data;
    });
  };

  const register = (data) => {
    return authApi.register(data).then((res) => {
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
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
