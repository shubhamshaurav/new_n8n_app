'use client';

import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import type { User } from '@/lib/types';
import { mockUsers } from '@/lib/mock-data';
import { usePathname, useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

interface AuthContextType {
  user: User | null;
  login: (email: string) => User | null;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

const protectedRoutes = ['/dashboard', '/admin', '/account', '/onboarding'];
const publicOnlyRoutes = ['/login', '/signup', '/forgot-password'];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Simulate checking for a logged-in user from a session
    const sessionUserEmail = sessionStorage.getItem('user_email');
    if (sessionUserEmail) {
      const foundUser = mockUsers.find(u => u.email === sessionUserEmail);
      setUser(foundUser || null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (loading) return;

    const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
    const isPublicOnlyRoute = publicOnlyRoutes.includes(pathname);

    if (!user && isProtectedRoute) {
      router.push('/login');
    } else if (user) {
      if (!user.onboardingCompleted && pathname !== '/onboarding') {
        router.push('/onboarding');
      } else if (user.onboardingCompleted && (isPublicOnlyRoute || pathname === '/onboarding')) {
        router.push('/dashboard');
      }
    }
  }, [user, loading, pathname, router]);

  const login = (email: string): User | null => {
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      sessionStorage.setItem('user_email', foundUser.email);
      // Redirection is handled by the useEffect hook
      return foundUser;
    }
    return null;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('user_email');
    router.push('/login');
  };

  const updateUser = useCallback((userData: Partial<User>) => {
    setUser(prevUser => {
      if (!prevUser) return null;
      const updatedUser = { ...prevUser, ...userData };

      // To maintain consistency in our mock data for the session
      const userIndex = mockUsers.findIndex(u => u.email === updatedUser.email);
      if (userIndex !== -1) {
        mockUsers[userIndex] = updatedUser as User;
      }

      return updatedUser;
    });
  }, []);

  const value = useMemo(() => ({ user, login, logout, updateUser, loading }), [user, loading, updateUser]);

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
