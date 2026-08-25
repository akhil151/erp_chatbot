import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthState, UserRole } from '../types';
import { apiClient } from '../api/client';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  quickLogin: (demoRole: 'student' | 'student2' | 'faculty' | 'admin') => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const DEMO_ACCOUNTS = {
  student: {
    label: 'Arun Kumar (Student - CSE 5A)',
    email: 'arun.student@college.edu',
    password: 'Password@123',
    role: 'student' as UserRole
  },
  student2: {
    label: 'Priya Sharma (Student - CSE 5A)',
    email: 'priya.student@college.edu',
    password: 'Password@123',
    role: 'student' as UserRole
  },
  faculty: {
    label: 'Dr. Rajesh Sharma (Faculty - CSE)',
    email: 'rajesh.faculty@college.edu',
    password: 'Password@123',
    role: 'faculty' as UserRole
  },
  admin: {
    label: 'Dean Office (Administrator)',
    email: 'admin@college.edu',
    password: 'AdminPassword@123',
    role: 'admin' as UserRole
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('college_erp_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchUserProfile = async () => {
    try {
      const res = await apiClient.get('/auth/me');
      setUser(res.data);
    } catch (err) {
      console.error('Failed to load user profile:', err);
      logout();
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchUserProfile();
    } else {
      setIsLoading(false);
    }
  }, [token]);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await apiClient.post('/auth/login', { email, password });
      const { access_token } = res.data;
      localStorage.setItem('college_erp_token', access_token);
      setToken(access_token);
      await fetchUserProfile();
    } catch (err: any) {
      setIsLoading(false);
      throw new Error(err.response?.data?.detail || 'Invalid login credentials');
    }
  };

  const quickLogin = async (demoRole: 'student' | 'student2' | 'faculty' | 'admin') => {
    const acc = DEMO_ACCOUNTS[demoRole];
    if (acc) {
      await login(acc.email, acc.password);
    }
  };

  const logout = () => {
    localStorage.removeItem('college_erp_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        isLoading,
        login,
        quickLogin,
        logout,
        refreshProfile: fetchUserProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
