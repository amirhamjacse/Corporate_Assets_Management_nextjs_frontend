'use client';

import { useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, CheckCircle2, Wrench, X } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import { useData } from '@/components/data/DataProvider';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/Toast';
import type { MaintenanceRecord } from '@/types';
import { MAINTENANCE_TYPES, MAINTENANCE_STATUSES, formatDate, formatCurrency, generateId } from '@/lib/seed';

export default function MaintenancePage() {
  const { assets, maintenance, addMaintenance, updateMaintenance, deleteMaintenance, completeMaintenance } = useData();
  const { user } = useAuth();
  const toast = useToast();
  const today = new Date().toISOString().split('T')[0];

  const [modalOpen, setModalOpen] = useState(false);
  const [editRec, setEditRec] = useState<MaintenanceRecord | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const records = [...maintenance].sort((a, b) => b.scheduledDate.localeCompare(a.scheduledDate));

  const filtered = records.filter(r => {
    const q = search.toLowerCase();
    const matchSearch = !q || `${r.assetName} ${r.title} ${r.technician}`.toLowerCase().includes(q);
    const matchStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = useMemo(() => ({
    total: maintenance.length,
    scheduled: maintenance.filter(m => m.status === 'Scheduled').length,
    inProgress: maintenance.filter(m => m.status === 'In Progress').length,
    completed: maintenance.filter(m => m.status === 'Completed').length,
  }), [maintenance]);

  const [assetId, setAssetId] = useState('');
  const [title, setTitle] = useState('');
  const [type, setType] = useState(MAINTENANCE_TYPES[0]);
  const [status, setStatus] = useState(MAINTENANCE_STATUSES[0]);
  const [scheduledDate, setScheduledDate] = useState(today);
  const [cost, setCost] = useState('0');
  const [technician, setTechnician] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!assetId) e.assetId = 'Select an asset';
    if (!title.trim()) e.title = 'Title required';
    if (!scheduledDate) e.scheduledDate = 'Date required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const openAdd = () => {
    setEditRec(null);
    setAssetId(''); setTitle(''); setType(MAINTENANCE_TYPES[0]); setStatus(MAINTENANCE_STATUSES[0]);
    setScheduledDate(today); setCost('0'); setTechnician(''); setNotes('');
    setModalOpen(true);
  };

  const openEdit = (rec: MaintenanceRecord) => {
    setEditRec(rec);
    setAssetId(rec.assetId); setTitle(rec.title); setType(rec.type); setStatus(rec.status);
    setScheduledDate(rec.scheduledDate); setCost(String(rec.cost)); setTechnician(rec.technician); setNotes(rec.notes);
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!validate()) return;
    const selectedAsset = assets.find(a => a.id === assetId);
    const data = { assetId, assetName: selectedAsset?.name || '', assetSerial: selectedAsset?.serialNumber || '', title: title.trim(), type: type as MaintenanceRecord['type'], status: status as MaintenanceRecord['status'], scheduledDate, completedDate: status === 'Completed' ? today : null, cost: Number(cost), technician: technician.trim(), notes: notes.trim(), createdBy: user?.name || 'Unknown' };
    if (editRec) { updateMaintenance(editRec.id, data); toast.addToast('Maintenance updated', 'info'); }
    else { addMaintenance({ ...data, id: generateId() }); toast.addToast('Maintenance scheduled', 'success'); }
    setModalOpen(false);
  };

  const handleComplete = (id: string) => {
    completeMaintenance(id);
    toast.addToast('Maintenance marked as completed', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Maintenance</h2>
          <p className="text-sm text-slate-500">Schedule and track asset maintenance</p>
        </div>
        <Button onClick={openAdd}><Plus size={14} /> Schedule Maintenance</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', val: stats.total, color: 'bg-slate-100 text-slate-700' },
          { label: 'Scheduled', val: stats.scheduled, color: 'bg-blue-100 text-blue-700' },
          { label: 'In Progress', val: stats.inProgress, color: 'bg-amber-100 text-amber-700' },
          { label: 'Completed', val: stats.completed, color: 'bg-emerald-100 text-emerald-700' },
        ].map(s => (
          <Card key={s.label} className="p-4">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color} inline-block px-2 py-0.5 rounded-md`}>{s.val}</p>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Search maintenance..." value={search} onChange={e => setSearch(e.target.value)}
            className="h-10 w-full pl-10 pr-4 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900" />
        </div>
        <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} options={[{ label: 'All Statuses', value: 'all' }, ...MAINTENANCE_STATUSES.map(s => ({ label: s, value: s }))]} />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Asset</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Task</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Type</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Status</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Scheduled</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Technician</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Cost</th>
              <th className="text-right px-5 py-3.5 font-semibold text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.filter(r => r.assetId).map(m => (
              <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center"><Wrench size={13} className="text-slate-400" /></div>
                    <div>
                      <p className="font-medium text-slate-900">{m.assetName}</p>
                      <p className="text-xs text-slate-400">{m.assetSerial}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-slate-700">{m.title}</td>
                <td className="px-5 py-3"><Badge>{m.type}</Badge></td>
                <td className="px-5 py-3"><Badge status={m.status}>{m.status}</Badge></td>
                <td className="px-5 py-3 text-slate-600 whitespace-nowrap">{formatDate(m.scheduledDate)}</td>
                <td className="px-5 py-3 text-slate-600">{m.technician}</td>
                <td className="px-5 py-3 text-slate-600">{formatCurrency(m.cost)}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-1">
                    {m.status !== 'Completed' && (
                      <button onClick={() => handleComplete(m.id)} className="p-2 rounded-lg hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 transition-colors" title="Complete">
                        <CheckCircle2 size={14} />
                      </button>
                    )}
                    {m.status !== 'Completed' && (
                      <button onClick={() => openEdit(m)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-blue-600 transition-colors" title="Edit">
                        <Pencil size={14} />
                      </button>
                    )}
                    <button onClick={() => { deleteMaintenance(m.id); toast.addToast('Maintenance deleted', 'info'); }} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors" title="Delete">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.filter(r => r.assetId).length === 0 && (
              <tr><td colSpan={8} className="px-5 py-10 text-center text-slate-400">No maintenance records found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editRec ? 'Edit Maintenance' : 'Schedule Maintenance'} size="lg">
        <div className="space-y-4">
          <Select label="Asset" id="m-asset" value={assetId} onChange={e => setAssetId(e.target.value)} options={[{ label: 'Select an asset...', value: '' }, ...assets.map(a => ({ label: `${a.name} (${a.serialNumber})`, value: a.id }))]} error={errors.assetId} />
          <Input label="Task Title *" id="m-title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Toner replacement, battery check, etc." error={errors.title} />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Type" id="m-type" value={type} onChange={e => setType(e.target.value)} options={MAINTENANCE_TYPES.map(t => ({ label: t, value: t }))} />
            <Select label="Status" id="m-status" value={status} onChange={e => setStatus(e.target.value)} options={MAINTENANCE_STATUSES.map(s => ({ label: s, value: s }))} />
          </div>
          <Input label="Scheduled Date *" type="date" id="m-date" value={scheduledDate} onChange={e => setScheduledDate(e.target.value)} error={errors.scheduledDate} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Cost ($)" id="m-cost" type="number" value={cost} onChange={e => setCost(e.target.value)} placeholder="0" />
            <Input label="Technician" id="m-tech" value={technician} onChange={e => setTechnician(e.target.value)} placeholder="Name or company" />
          </div>
          <Input label="Notes" id="m-notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Details about the maintenance task" />
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editRec ? 'Save Changes' : 'Schedule'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
