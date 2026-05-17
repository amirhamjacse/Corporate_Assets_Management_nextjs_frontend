'use client';

import { useEffect, type ReactNode } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter, usePathname } from 'next/navigation';

export default function AuthLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isAuthenticated && pathname !== '/login' && pathname !== '/register') {
      router.push('/dashboard');
    }
  }, [isAuthenticated, pathname, router]);

  if (isAuthenticated) return null;
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4">
      {children}
    </div>
  );
}
