'use client';

import { useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, Eye } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useData } from '@/components/data/DataProvider';
import type { Asset } from '@/types';
import { ASSET_CATEGORIES, ASSET_STATUSES, ASSET_CONDITIONS, formatCurrency, formatDate, generateId } from '@/lib/seed';

const PALETTE = ['#e0e7ff','#dbeafe','#fce7f3','#d1fae5','#fef3c7','#ede9fe','#ddd6fe','#ccfbf1','#f1f5f9','#e0f2fe','#fef9c3','#f3e8ff','#ffedd5','#ecfccb'];
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function AssetForm({ initial, onSubmit, onClose }: { initial?: Partial<Asset>; onSubmit: (data: Partial<Asset>) => void; onClose: () => void }) {
  const [name, setName] = useState(initial?.name || '');
  const [sn, setSn] = useState(initial?.serialNumber || '');
  const [category, setCategory] = useState(initial?.category || ASSET_CATEGORIES[0]);
  const [brand, setBrand] = useState(initial?.brand || '');
  const [model, setModel] = useState(initial?.model || '');
  const [price, setPrice] = useState(initial?.purchasePrice ? String(initial.purchasePrice) : '');
  const [purchaseDate, setPurchaseDate] = useState(initial?.purchaseDate || '');
  const [status, setStatus] = useState(initial?.status || ASSET_STATUSES[0]);
  const [condition, setCondition] = useState(initial?.condition || ASSET_CONDITIONS[0]);
  const [location, setLocation] = useState(initial?.location || '');
  const [notes, setNotes] = useState(initial?.notes || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!sn.trim()) e.sn = 'Serial number is required';
    if (!brand.trim()) e.brand = 'Brand is required';
    if (!model.trim()) e.model = 'Model is required';
    if (!price || isNaN(Number(price))) e.price = 'Valid price required';
    if (!purchaseDate) e.purchaseDate = 'Purchase date required';
    if (!location.trim()) e.location = 'Location required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit({
      name: name.trim(),
      serialNumber: sn.trim(),
      category, brand, model,
      purchasePrice: Number(price),
      purchaseDate,
      status: status as Asset['status'],
      condition: condition as Asset['condition'],
      location: location.trim(),
      notes: notes.trim(),
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Asset Name *" id="a-name" value={name} onChange={e => setName(e.target.value)} placeholder="MacBook Pro 16&quot;" error={errors.name} />
        <Input label="Serial Number *" id="a-sn" value={sn} onChange={e => setSn(e.target.value)} placeholder="MBP2024-001" error={errors.sn} />
        <Select label="Category" id="a-cat" value={category} onChange={e => setCategory(e.target.value)} options={ASSET_CATEGORIES.map(c => ({ label: c, value: c }))} />
        <Select label="Status" id="a-st" value={status} onChange={e => setStatus(e.target.value)} options={ASSET_STATUSES.map(s => ({ label: s, value: s }))} />
        <Input label="Brand *" id="a-brand" value={brand} onChange={e => setBrand(e.target.value)} placeholder="Apple" error={errors.brand} />
        <Input label="Model *" id="a-model" value={model} onChange={e => setModel(e.target.value)} placeholder='MacBook Pro 16" M3' error={errors.model} />
        <Select label="Condition" id="a-cond" value={condition} onChange={e => setCondition(e.target.value)} options={ASSET_CONDITIONS.map(c => ({ label: c, value: c }))} />
        <Input label="Purchase Date *" type="date" id="a-date" value={purchaseDate} onChange={e => setPurchaseDate(e.target.value)} error={errors.purchaseDate} />
        <Input label="Purchase Price ($) *" id="a-price" type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="2499" error={errors.price} />
        <Input label="Location *" id="a-loc" value={location} onChange={e => setLocation(e.target.value)} placeholder="IT Storage – Rack A" error={errors.location} />
        <div className="sm:col-span-2">
          <Input label="Notes" id="a-notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Additional notes" />
        </div>
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit}>{initial?.id ? 'Save Changes' : 'Add Asset'}</Button>
      </div>
    </div>
  );
}

export default function AssetsPage() {
  const { assets, addAsset, updateAsset, deleteAsset } = useData();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [addOpen, setAddOpen] = useState(false);
  const [editAsset, setEditAsset] = useState<Asset | null>(null);
  const [viewAsset, setViewAsset] = useState<Asset | null>(null);

  const filtered = useMemo(() => {
    return assets.filter(a => {
      const matchSearch = !search || `${a.name} ${a.serialNumber} ${a.brand} ${a.category}`.toLowerCase().includes(search.toLowerCase());
      const matchCategory = categoryFilter === 'all' || a.category === categoryFilter;
      const matchStatus = statusFilter === 'all' || a.status === statusFilter;
      return matchSearch && matchCategory && matchStatus;
    });
  }, [assets, search, categoryFilter, statusFilter]);

  const handleAdd = (data: Partial<Asset>) => {
    addAsset({ ...(data as Asset), id: generateId(), assignedTo: null, assignedToName: null, imageColor: PALETTE[Math.floor(Math.random() * PALETTE.length)], imageLetter: LETTERS[Math.floor(Math.random() * LETTERS.length)], });
    setAddOpen(false);
  };

  const handleUpdate = (data: Partial<Asset>) => {
    if (editAsset) { updateAsset(editAsset.id, data); setEditAsset(null); }
  };

  const handleDelete = (id: string) => {
    deleteAsset(id);
  };
  const { addAsset: _, ...data } = useData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Assets</h2>
          <p className="text-sm text-slate-500">{assets.length} total assets in the system</p>
        </div>
        <Button onClick={() => { setEditAsset(null); setAddOpen(true); }}>
          <Plus size={14} /> Add Asset
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text" placeholder="Search assets..." value={search} onChange={e => setSearch(e.target.value)}
            className="h-10 w-full pl-10 pr-4 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
          />
        </div>
        <Select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} options={[{ label: 'All Categories', value: 'all' }, ...ASSET_CATEGORIES.map(c => ({ label: c, value: c }))]} />
        <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} options={[{ label: 'All Statuses', value: 'all' }, ...ASSET_STATUSES.map(s => ({ label: s, value: s }))]} />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Asset</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Category</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Brand / Model</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Status</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Condition</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Assigned To</th>
              <th className="text-left px-5 py-3.5 font-semibold text-slate-600">Purchase Price</th>
              <th className="text-right px-5 py-3.5 font-semibold text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr><td colSpan={8} className="px-5 py-12 text-center text-slate-400">No assets found matching your criteria.</td></tr>
            ) : filtered.map(asset => (
              <tr key={asset.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0" style={{ background: asset.imageColor }}>{asset.imageLetter || asset.name.charAt(0)}</div>
                    <div>
                      <p className="font-medium text-slate-900">{asset.name}</p>
                      <p className="text-xs text-slate-400">{asset.serialNumber}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-slate-600">{asset.category}</td>
                <td className="px-5 py-3 text-slate-600">{asset.brand} / {asset.model}</td>
                <td className="px-5 py-3"><Badge status={asset.status}>{asset.status}</Badge></td>
                <td className="px-5 py-3"><Badge status={asset.condition}>{asset.condition}</Badge></td>
                <td className="px-5 py-3 text-slate-600">{asset.assignedToName || '—'}</td>
                <td className="px-5 py-3 text-slate-600">{formatCurrency(asset.purchasePrice)}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => setViewAsset(asset)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors" title="View">
                      <Eye size={14} />
                    </button>
                    <button onClick={() => setEditAsset(asset)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-blue-600 transition-colors" title="Edit">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => handleDelete(asset.id)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors" title="Delete">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      <Modal open={addOpen || !!editAsset} onClose={() => { setAddOpen(false); setEditAsset(null); }} title={editAsset ? 'Edit Asset' : 'Add New Asset'} size="xl">
        <AssetForm initial={editAsset || undefined} onSubmit={editAsset ? handleUpdate : handleAdd} onClose={() => { setAddOpen(false); setEditAsset(null); }} />
      </Modal>

      {/* View Modal */}
      <Modal open={!!viewAsset} onClose={() => setViewAsset(null)} title={viewAsset?.name || 'Asset Details'} size="sm">
        {viewAsset && (
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="h-14 w-14 rounded-xl flex items-center justify-center text-xl font-bold text-white" style={{ background: viewAsset.imageColor }}>{viewAsset.imageLetter}</div>
              <div>
                <p className="font-semibold text-slate-900">{viewAsset.name}</p>
                <p className="text-sm text-slate-500">{viewAsset.serialNumber}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[['Category', viewAsset.category], ['Brand', viewAsset.brand], ['Model', viewAsset.model], ['Location', viewAsset.location], ['Purchase Date', formatDate(viewAsset.purchaseDate)], ['Purchase Price', formatCurrency(viewAsset.purchasePrice)]].map(([lbl, val]) => (
                <div key={lbl}>
                  <p className="text-xs text-slate-400 font-medium">{lbl}</p>
                  <p className="text-sm text-slate-900">{val}</p>
                </div>
              ))}
              <div><p className="text-xs text-slate-400 font-medium">Status</p><Badge status={viewAsset.status}>{viewAsset.status}</Badge></div>
              <div><p className="text-xs text-slate-400 font-medium">Condition</p><Badge status={viewAsset.condition}>{viewAsset.condition}</Badge></div>
              <div><p className="text-xs text-slate-400 font-medium">Assigned To</p><p className="text-sm text-slate-900">{viewAsset.assignedToName || '—'}</p></div>
              {viewAsset.notes && <div className="col-span-2"><p className="text-xs text-slate-400 font-medium">Notes</p><p className="text-sm text-slate-900">{viewAsset.notes}</p></div>}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
