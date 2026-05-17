'use client';

import { useState } from 'react';
import { Save, Bell, Shield, Users, Palette } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/Toast';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Header from '@/components/layout/Header';
import Button from '@/components/ui/Button';

const tabs = ['Profile', 'Notifications', 'Security', 'Appearance'] as const;

export default function SettingsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>('Profile');

  return (
    <div className="space-y-6">
      <Header title="Settings" breadcrumbs={[]} />
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="w-full sm:w-44 shrink-0 flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
          {tabs.map(tab => (
            <button key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="flex-1 min-w-0">
          {activeTab === 'Profile' && (
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-blue-100"><Users size={18} className="text-blue-600" /></div>
                <div><h3 className="text-base font-semibold text-slate-900">Profile Settings</h3><p className="text-sm text-slate-500">Update your personal information</p></div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-16 w-16 rounded-full flex items-center justify-center text-2xl font-bold text-white" style={{ backgroundColor: user?.avatarColor || '#3b82f6' }}>{user?.name?.charAt(0)}</div>
                  <div>
                    <p className="text-sm text-slate-500 mb-2">Avatar cannot be changed in demo mode.</p>
                    <button className="text-sm font-medium text-slate-900 hover:underline">Upload new avatar</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Full Name" defaultValue={user?.name} />
                  <Input label="Email" type="email" defaultValue={user?.email} />
                  <Input label="Department" defaultValue={user?.department} />
                  <Input label="Role" defaultValue={user?.role} disabled />
                </div>
                <div className="flex justify-end pt-2">
                  <Button onClick={() => toast.addToast('Profile updated', 'success')}><Save size={13} /> Save Profile</Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'Notifications' && (
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-amber-100"><Bell size={18} className="text-amber-600" /></div>
                <div><h3 className="text-base font-semibold text-slate-900">Notification Settings</h3><p className="text-sm text-slate-500">Manage your notification preferences</p></div>
              </div>
              <div className="space-y-4">
                {([
                  ['Asset Check-in/Check-out', true] as [string, boolean],
                  ['Maintenance Reminders', true] as [string, boolean],
                  ['New Assignment', true] as [string, boolean],
                  ['Asset Status Changes', false] as [string, boolean],
                  ['Security Alerts', true] as [string, boolean],
                  ['Weekly Digest', false] as [string, boolean],
                ] as [string, boolean][]).map(([label, checked]) => (
                  <label key={label} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
                    <span className="text-sm text-slate-700">{label}</span>
                    <input type="checkbox" defaultChecked={checked} className="h-4 w-4 rounded border-slate-300 accent-slate-900" />
                  </label>
                ))}
                <div className="flex justify-end pt-2">
                  <Button onClick={() => toast.addToast('Notification preferences saved', 'success')}><Save size={13} /> Save Preferences</Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'Security' && (
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-red-100"><Shield size={18} className="text-red-600" /></div>
                <div><h3 className="text-base font-semibold text-slate-900">Security Settings</h3><p className="text-sm text-slate-500">Manage your password and security</p></div>
              </div>
              <div className="space-y-4">
                <Input label="Current Password" type="password" placeholder="Enter current password" />
                <Input label="New Password" type="password" placeholder="Enter new password" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Phone Number" placeholder="+1 (555) 000-0000" />
                  <Input label="Backup Email" type="email" placeholder="backup@email.com" />
                </div>
                <div className="flex justify-end pt-2">
                  <Button onClick={() => toast.addToast('Security settings updated', 'success')}><Shield size={13} /> Update Security</Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'Appearance' && (
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-purple-100"><Palette size={18} className="text-purple-600" /></div>
                <div><h3 className="text-base font-semibold text-slate-900">Appearance</h3><p className="text-sm text-slate-500">Customize the look of your dashboard</p></div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-700">Accent Color</label>
                  <div className="flex gap-3 mt-2">
                    {['#3b82f6','#8b5cf6','#10b981','#f59e0b','#ec4899','#ef4444','#06b6d4','#000000'].map(c => (
                      <button key={c} className="h-9 w-9 rounded-full border-2 border-slate-200 hover:scale-110 transition-transform" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </div>
                <label className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50">
                  <span className="text-sm text-slate-700">Compact Mode (denser table)</span>
                  <input type="checkbox" className="h-4 w-4 rounded border-slate-300 accent-slate-900" />
                </label>
                <div className="flex justify-end pt-2">
                  <Button onClick={() => toast.addToast('Appearance settings saved', 'success')}><Save size={13} /> Save Appearance</Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
