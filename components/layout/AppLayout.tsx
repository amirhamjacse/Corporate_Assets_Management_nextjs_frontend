'use client';

import { useAuth } from '@/components/auth/AuthProvider';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import { usePathname } from 'next/navigation';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  if (!isAuthenticated) return <>{children}</>;

  const titles: Record<string, { title: string; breadcrumbs?: { label: string }[] }> = {
    '/dashboard': { title: 'Dashboard', breadcrumbs: [] },
    '/assets': { title: 'Assets', breadcrumbs: [] },
    '/check-in-out': { title: 'Check-in / Check-out', breadcrumbs: [] },
    '/maintenance': { title: 'Maintenance', breadcrumbs: [] },
    '/reports': { title: 'Reports & Analytics', breadcrumbs: [] },
    '/users': { title: 'Users', breadcrumbs: [] },
    '/settings': { title: 'Settings', breadcrumbs: [] },
  };
  const info = titles[pathname] || { title: '' };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="ml-60">
        <Header title={info.title} breadcrumbs={info.breadcrumbs} />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
