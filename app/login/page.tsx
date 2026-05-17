'use client';

import { useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthLayout from '@/components/layout/AuthLayout';
import Input from '@/components/ui/Input';
import { useAuth } from '@/components/auth/AuthProvider';

function LoginContent() {
  const [email, setEmail] = useState('admin@corp.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const err = login(email, password);
      if (err) { setError(err); setLoading(false); return; }
      router.push('/dashboard');
    } catch { setError('An unexpected error occurred.'); setLoading(false); }
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 px-8 py-10">
        <div className="text-center mb-8">
          <div className="h-12 w-12 rounded-xl bg-slate-900 flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
          <p className="text-sm text-slate-500 mt-1">Sign in to AssetHub</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">{error}</div>}
          <Input label="Email" type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@corp.com" required />
          <Input label="Password" type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required />
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" className="rounded border-slate-300" /> Remember me
            </label>
            <a href="#" className="text-sm font-medium text-slate-900 hover:underline">Forgot password?</a>
          </div>
          <button type="submit" disabled={loading} className="w-full h-11 bg-slate-900 text-white rounded-lg font-medium text-sm hover:bg-slate-800 active:bg-slate-950 transition-colors disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="font-medium text-slate-900 hover:underline">Sign up</Link>
        </p>
        <div className="mt-6 p-3 rounded-lg bg-slate-50 border border-slate-200">
          <p className="text-xs text-slate-500 font-medium mb-1">Demo credentials</p>
          <p className="text-xs text-slate-400">Admin: admin@corp.com / admin123</p>
          <p className="text-xs text-slate-400">Manager: sarah.j@corp.com / manager123</p>
          <p className="text-xs text-slate-400">Employee: mike.c@corp.com / emp123</p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <AuthLayout>
      <Suspense fallback={<div className="w-full max-w-md text-center py-8">Loading...</div>}>
        <LoginContent />
      </Suspense>
    </AuthLayout>
  );
}
