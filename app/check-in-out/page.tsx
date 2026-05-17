'use client';

import { useState, useMemo } from 'react';
import { ArrowLeftRight, AlertTriangle, CheckCircle2, Search } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import { useData } from '@/components/data/DataProvider';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/Toast';
import type { Assignment } from '@/types';
import { generateId, formatDate } from '@/lib/seed';

export default function CheckInOutPage() {
  const { assets, assignments, addAssignment, returnAssignment } = useData();
  const { users } = useAuth();
  const toast = useToast();
  const today = new Date().toISOString().split('T')[0];

  const active = useMemo(() => assignments.filter(a => a.status === 'Active'), [assignments]);
  const returned = useMemo(() => assignments.filter(a => a.status !== 'Active'), [assignments]);

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [assetId, setAssetId] = useState('');
  const [userId, setUserId] = useState('');
  const [expectedReturn, setExpectedReturn] = useState(today);
  const [searchActive, setSearchActive] = useState('');
  const [searchReturned, setSearchReturned] = useState('');

  const availableAssets = assets.filter(a => a.status === 'Available');

  const filteredActive = active.filter(a => `${a.assetName} ${a.userName} ${a.assetSerial}`.toLowerCase().includes(searchActive.toLowerCase()));
  const filteredReturned = returned.filter(a => `${a.assetName} ${a.userName} ${a.assetSerial}`.toLowerCase().includes(searchReturned.toLowerCase()));

  const handleCheckout = () => {
    if (!assetId || !userId) { toast.addToast('Please select an asset and user.', 'error'); return; }
    const selectedAsset = assets.find(a => a.id === assetId);
    const selectedUser = users.find(u => u.id === userId);
    if (!selectedAsset || !selectedUser) return;

    addAssignment({
      id: generateId(), assetId: selectedAsset.id, assetName: selectedAsset.name, assetSerial: selectedAsset.serialNumber,
      userId: selectedUser.id, userName: selectedUser.name, userEmail: selectedUser.email,
      assignedDate: today, returnDate: null, expectedReturnDate: expectedReturn, status: 'Active',
      notes: `Assigned via check-in/check-out system`,
    });
    toast.addToast(`${selectedAsset.name} assigned to ${selectedUser.name}`, 'success');
    setCheckoutOpen(false);
    setAssetId(''); setUserId(''); setExpectedReturn(today);
  };

  const handleReturn = (id: string) => {
    const assignment = assignments.find(a => a.id === id);
    returnAssignment(id);
    if (assignment) toast.addToast(`${assignment.assetName} returned successfully`, 'success');
  };

  const DueBadge = ({ date }: { date: string }) => {
    const remaining = Math.floor((new Date(date).getTime() - new Date(today).getTime()) / 86400000);
    if (remaining < 0) return <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-700"><AlertTriangle size={10} /> {(remaining)}d overdue</span>;
    if (remaining <= 3) return <span className="inline-xs font-semibold text-amber-700">{remaining}d left</span>;
    return <span className="text-xs text-slate-500">{formatDate(date)}</span>;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Check-in / Check-out</h2>
          <p className="text-sm text-slate-500">{active.length} active assignments</p>
        </div>
        <Button onClick={() => setCheckoutOpen(true)}><ArrowLeftRight size={14} /> New Check-out</Button>
      </div>

      {/* Active Assignments */}
      <Card>
        <div className="px-5 pt-5 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">Active Assignments</h3>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Filter..." value={searchActive} onChange={e => setSearchActive(e.target.value)} className="h-8 w-48 pl-8 pr-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900" />
          </div>
        </div>
        <div className="px-5 pt-3">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-slate-100">
                <th className="text-left py-2.5 px-2">Asset</th>
                <th className="text-left py-2.5 px-2">Assigned To</th>
                <th className="text-left py-2.5 px-2">Assigned Date</th>
                <th className="text-left py-2.5 px-2">Expected Return</th>
                <th className="text-right py-2.5 px-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredActive.map(a => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="py-3 px-2">
                    <p className="font-medium text-slate-900">{a.assetName}</p>
                    <p className="text-xs text-slate-400">{a.assetSerial}</p>
                  </td>
                  <td className="py-3 px-2">
                    <p className="text-slate-700">{a.userName}</p>
                    <p className="text-xs text-slate-400">{a.userEmail}</p>
                  </td>
                  <td className="py-3 px-2 text-slate-600">{formatDate(a.assignedDate)}</td>
                  <td className="py-3 px-2"><DueBadge date={a.expectedReturnDate} /></td>
                  <td className="py-3 px-2 text-right">
                    <Button size="sm" variant="outline" onClick={() => handleReturn(a.id)}>
                      <CheckCircle2 size={13} /> Return
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredActive.length === 0 && <p className="py-6 text-center text-sm text-slate-400">No active assignments</p>}
        </div>
      </Card>

      {/* Return History */}
      <Card>
        <div className="px-5 pt-5 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">Return History</h3>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" placeholder="Filter..." value={searchReturned} onChange={e => setSearchReturned(e.target.value)} className="h-8 w-48 pl-8 pr-2 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900" />
          </div>
        </div>
        <div className="px-5 pt-3">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-slate-100">
                <th className="text-left py-2.5 px-2">Asset</th>
                <th className="text-left py-2.5 px-2">User</th>
                <th className="text-left py-2.5 px-2">Assigned / Returned</th>
                <th className="text-left py-2.5 px-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredReturned.map(a => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="py-3 px-2">
                    <p className="font-medium text-slate-900">{a.assetName}</p>
                    <p className="text-xs text-slate-400">{a.assetSerial}</p>
                  </td>
                  <td className="py-3 px-2 text-slate-700">{a.userName}</td>
                  <td className="py-3 px-2 text-slate-600 text-xs">{formatDate(a.assignedDate)} – {formatDate(a.returnDate)}</td>
                  <td className="py-3 px-2"><Badge status={a.status}>{a.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredReturned.length === 0 && <p className="py-6 text-center text-sm text-slate-400">No return history yet</p>}
        </div>
      </Card>

      {/* Check-out Modal */}
      <Modal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} title="New Check-out" size="sm">
        <div className="space-y-4">
          <Select label="Asset" id="co-asset" value={assetId} onChange={e => setAssetId(e.target.value)} options={[{ label: 'Select an asset...', value: '' }, ...availableAssets.map(a => ({ label: `${a.name} (${a.serialNumber})`, value: a.id }))]} />
          <Select label="Employee" id="co-user" value={userId} onChange={e => setUserId(e.target.value)} options={[{ label: 'Select an employee...', value: '' }, ...users.filter(u => u.role !== 'Admin').map(u => ({ label: `${u.name} (${u.department})`, value: u.id }))]} />
          <Input label="Expected Return Date" type="date" id="co-date" value={expectedReturn} onChange={e => setExpectedReturn(e.target.value)} />
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="outline" onClick={() => setCheckoutOpen(false)}>Cancel</Button>
            <Button onClick={handleCheckout}>Confirm Check-out</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
