'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { User } from '@/types';
import { SEED_USERS } from '@/lib/seed';

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (email: string, password: string) => string | null;
  logout: () => void;
  isAuthenticated: boolean;
  addUser: (user: User) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  deleteUser: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function getUsers(): User[] {
  if (typeof window === 'undefined') return SEED_USERS;
  const stored = localStorage.getItem('cam_users');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('cam_users', JSON.stringify(SEED_USERS));
  return SEED_USERS;
}

function saveUsers(users: User[]) {
  if (typeof window !== 'undefined') localStorage.setItem('cam_users', JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => getUsers());
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, password: string): string | null => {
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return 'Invalid email or password.';
    if (typeof window !== 'undefined') localStorage.setItem('cam_current_user', found.id);
    setUser(found);
    return null;
  }, [users]);

  const logout = useCallback(() => {
    if (typeof window !== 'undefined') localStorage.removeItem('cam_current_user');
    setUser(null);
  }, []);

  const addUser = useCallback((u: User) => {
    setUsers(prev => {
      const next = [...prev, u];
      saveUsers(next);
      return next;
    });
  }, []);

  const updateUser = useCallback((id: string, data: Partial<User>) => {
    setUsers(prev => {
      const next = prev.map(u => u.id === id ? { ...u, ...data } : u);
      saveUsers(next);
      return next;
    });
  }, []);

  const deleteUser = useCallback((id: string) => {
    setUsers(prev => {
      const next = prev.filter(u => u.id !== id);
      saveUsers(next);
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, users, login, logout, isAuthenticated: !!user, addUser, updateUser, deleteUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
