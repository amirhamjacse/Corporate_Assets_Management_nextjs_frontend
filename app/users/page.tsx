'use client';

import { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Search, Mail, Briefcase } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import Header from '@/components/layout/Header';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/Toast';
import { DEPARTMENTS, generateId } from '@/lib/seed';
import type { UserRole } from '@/types';

export default function UsersPage() {
  const { user: currentUser, users, addUser, updateUser, deleteUser } = useAuth();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState<typeof users[0] | null>(null);
  const [search, setSearch] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Employee');
  const [department, setDepartment] = useState('Engineering');

  const isAdmin = currentUser?.role === 'Admin';

  const filtered = useMemo(() => {
    if (!search) return users;
    const q = search.toLowerCase();
    return users.filter(u => `${u.name} ${u.email} ${u.department} ${u.role}`.toLowerCase().includes(q));
  }, [users, search]);

  const openAdd = () => {
    setEditUser(null);
    setName(''); setEmail(''); setPassword(''); setRole('Employee'); setDepartment('Engineering');
    setOpen(true);
  };
  const openEdit = (u: typeof users[0]) => {
    setEditUser(u);
    setName(u.name); setEmail(u.email); setRole(u.role); setDepartment(u.department); setPassword('');
    setOpen(true);
  };

  const handleSave = () => {
    if (!name.trim() || !email.trim() || !email.includes('@') || !department.trim()) {
      toast.addToast('All required fields must be filled.', 'error');
      return;
    }
    if (!editUser && password.length < 6) { toast.addToast('Password must be at least 6 characters.', 'error'); return; }
    if (!editUser && users.find(u => u.email === email)) { toast.addToast('Email already in use.', 'error'); return; }

    if (editUser) {
      const updates: Record<string, unknown> = { name: name.trim(), role: role as UserRole, department: department.trim() };
      if (password) updates.password = password;
      updateUser(editUser.id, updates);
      toast.addToast('User updated', 'info');
    } else {
      const palette = ['#3b82f6','#8b5cf6','#10b981','#f59e0b','#ec4899','#06b6d4','#ef4444','#84cc16'];
      addUser({
        id: generateId(), name: name.trim(), email: email.trim(), password, role: role as UserRole, department: department.trim(),
        avatarColor: palette[Math.floor(Math.random() * palette.length)], createdAt: new Date().toISOString().split('T')[0],
      });
      toast.addToast('User created', 'success');
    }
    setOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (id === currentUser?.id) { toast.addToast('You cannot delete your own account.', 'error'); return; }
    deleteUser(id);
    toast.addToast(`${name} removed`, 'info');
  };

  const roles = ['Admin','Manager','Employee'];

  return (
    <div className="space-y-6">
      <Header title="Users" breadcrumbs={[]} />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Users</h2>
          <p className="text-sm text-slate-500">{users.length} registered users</p>
        </div>
        {isAdmin && <Button onClick={openAdd}><Plus size={14} /> Add User</Button>}
      </div>

      <div className="relative flex-1 max-w-md">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)}
          className="h-10 w-full pl-10 pr-4 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(u => (
          <Card key={u.id} className="hover:shadow-md transition-shadow">
            <div className="px-5 pt-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0" style={{ backgroundColor: u.avatarColor }}>{u.name.charAt(0)}</div>
                  <div>
                    <p className="font-semibold text-slate-900">{u.name}</p>
                    <p className="text-sm text-slate-500">{u.email}</p>
                  </div>
                </div>
                <Badge status={u.role}>{u.role}</Badge>
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Briefcase size={12} />{u.department}</span>
                <span className="flex items-center gap-1"><Mail size={12} />{u.email}</span>
              </div>
              {u.id === currentUser?.id && <p className="mt-2 text-xs text-blue-600 font-medium">★ Current user</p>}
              {isAdmin && (
                <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                  <Button size="sm" variant="ghost" className="flex-1" onClick={() => openEdit(u)}><Pencil size={13} /> Edit</Button>
                  <Button size="sm" variant="ghost" className="flex-1 text-red-600" onClick={() => handleDelete(u.id, u.name)}><Trash2 size={13} /> Delete</Button>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editUser ? 'Edit User' : 'Add New User'} size="md">
        <div className="space-y-4">
          <Input label="Full Name *" id="u-name" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" />
          <Input label="Email *" id="u-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@corp.com" />
          {!editUser && <Input label="Password *" id="u-pass" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimum 6 characters" />}
          <div className="grid grid-cols-2 gap-4">
            <Select label="Role" id="u-role" value={role} onChange={e => setRole(e.target.value)} options={roles.map(r => ({ label: r, value: r }))} />
            <Select label="Department" id="u-dept" value={department} onChange={e => setDepartment(e.target.value)} options={DEPARTMENTS.map(d => ({ label: d, value: d }))} />
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editUser ? 'Save Changes' : 'Add User'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
