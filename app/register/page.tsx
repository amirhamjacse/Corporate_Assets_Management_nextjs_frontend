'use client';

import { useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthLayout from '@/components/layout/AuthLayout';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { useAuth } from '@/components/auth/AuthProvider';
import { DEPARTMENTS } from '@/lib/seed';

const roles = [
  { label: 'Employee', value: 'Employee' },
  { label: 'Manager', value: 'Manager' },
  { label: 'Admin', value: 'Admin' },
];

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Employee');
  const [department, setDepartment] = useState('Engineering');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { addUser, users } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (users.find(u => u.email === email)) { setError('Email already registered.'); return; }
    setLoading(true);
    const palette = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#ef4444', '#84cc16'];
    const newUser = {
      id: `u${Date.now()}`,
      name, email, password, role: role as 'Admin' | 'Manager' | 'Employee', department,
      avatarColor: palette[Math.floor(Math.random() * palette.length)],
      createdAt: new Date().toISOString().split('T')[0],
    };
    addUser(newUser);
    router.push('/login');
  };

  return (
    <AuthLayout>
      <Suspense fallback={<div className="w-full max-w-md text-center py-8">Loading...</div>}>
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 px-8 py-10">
            <div className="text-center mb-8">
              <div className="h-12 w-12 rounded-xl bg-slate-900 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Create account</h2>
              <p className="text-sm text-slate-500 mt-1">Join AssetHub today</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">{error}</div>}
              <Input label="Full Name" id="name" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" required />
              <Input label="Email" type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@corp.com" required />
              <Input label="Password" type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min 6 characters" required />
              <Select label="Role" id="role" value={role} onChange={e => setRole(e.target.value)} options={roles} />
              <Select label="Department" id="department" value={department} onChange={e => setDepartment(e.target.value)} options={DEPARTMENTS.map(d => ({ label: d, value: d }))} />
              <button type="submit" disabled={loading} className="w-full h-11 bg-slate-900 text-white rounded-lg font-medium text-sm hover:bg-slate-800 active:bg-slate-950 transition-colors disabled:opacity-50">
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{' '}
              <Link href="/login" className="font-medium text-slate-900 hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </Suspense>
    </AuthLayout>
  );
}
