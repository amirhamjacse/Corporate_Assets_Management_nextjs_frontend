'use client';

import { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid, Legend } from 'recharts';
import { Download, Printer } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Card, { CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useData } from '@/components/data/DataProvider';
import { useAuth } from '@/components/auth/AuthProvider';
import { formatCurrency, formatDate } from '@/lib/seed';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

export default function ReportsPage() {
  const { assets, assignments, maintenance } = useData();
  const { users } = useAuth();

  const byCategory = useMemo(() => {
    const grouped: Record<string, { count: number; value: number }> = {};
    assets.forEach(a => {
      if (!grouped[a.category]) grouped[a.category] = { count: 0, value: 0 };
      grouped[a.category].count++;
      grouped[a.category].value += a.purchasePrice;
    });
    return Object.entries(grouped).map(([name, v]) => ({ name, ...v })).sort((a, b) => b.count - a.count);
  }, [assets]);

  const byDept = useMemo(() => {
    const grouped: Record<string, { assigned: number; users: number }> = {};
    users.filter(u => u.role !== 'Admin').forEach(u => { if (!grouped[u.department]) grouped[u.department] = { assigned: 0, users: 0 }; grouped[u.department].users++; });
    assignments.filter(a => a.status === 'Active').forEach(a => { const u = users.find(us => us.id === a.userId); if (u && grouped[u.department]) grouped[u.department].assigned++; });
    return Object.entries(grouped).map(([name, v]) => ({ name, ...v }));
  }, [assignments, users]);

  const byCondition = useMemo(() => {
    const m: Record<string, number> = {};
    assets.forEach(a => { m[a.condition] = (m[a.condition] || 0) + 1; });
    return Object.entries(m).map(([name, value]) => ({ name, value }));
  }, [assets]);

  const recentLoans = [...assignments].sort((a, b) => b.assignedDate.localeCompare(a.assignedDate)).slice(0, 8);
  const [now] = useState(() => Date.now());

  const totalDepreciated = useMemo(() =>
    assets.reduce((s, a) => {
      const ageMonths = Math.max(0, Math.floor((now - new Date(a.purchaseDate).getTime()) / 2592000000));
      const depreciation = a.purchasePrice * Math.min(ageMonths / 60, 0.8);
      return s + Math.max(0, a.purchasePrice - depreciation);
    }, 0),
    [assets, now]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Reports & Analytics</h2>
          <p className="text-sm text-slate-500">Asset insights and utilization overview</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Download size={13} /> Export</Button>
          <Button variant="outline" size="sm"><Printer size={13} /> Print</Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Asset Acquired Value', val: formatCurrency(assets.reduce((s, a) => s + a.purchasePrice, 0)), sub: `${assets.length} total assets` },
          { label: 'Current Book Value', val: formatCurrency(totalDepreciated), sub: 'Estimated depreciated value' },
          { label: 'Maintenance Costs YTD', val: formatCurrency(maintenance.reduce((s, m) => s + m.cost, 0)), sub: `${maintenance.filter(m => m.status === 'Completed' || m.status === 'In Progress').length} records` },
          { label: 'Utilization Rate', val: `${Math.round(assignments.filter(a => a.status === 'Active').length / (assets.length || 1) * 100)}%`, sub: 'Assets currently assigned' },
        ].map(s => (
          <Card key={s.label} className="p-4">
            <p className="text-xs text-slate-500 font-medium">{s.label}</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{s.val}</p>
            <p className="text-xs text-slate-400 mt-1">{s.sub}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assets by category */}
        <Card>
          <div className="px-5 pt-5 flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">Assets by Category</h3>
          </div>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={byCategory} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} width={100} />
                  <Tooltip />
                  <Bar dataKey="count" name="Assets" radius={[0, 4, 4, 0]}>
                     {byCategory.map((_item, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Assignment by department */}
        <Card>
          <div className="px-5 pt-5">
            <h3 className="text-base font-semibold text-slate-900">Assignments by Department</h3>
          </div>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={byDept} dataKey="assigned" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={(props) => { const p = props.payload as { name: string; assigned: number }; return `${p.name}: ${p.assigned}`; }}>
                    {byDept.map((_item, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Condition breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <div className="px-5 pt-5"><h3 className="text-base font-semibold text-slate-900">Asset Condition</h3></div>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={byCondition} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={65}>
                    {byCondition.map((d) => <Cell key={d.name} fill={d.name === 'New' ? '#10b981' : d.name === 'Good' ? '#3b82f6' : d.name === 'Fair' ? '#f59e0b' : '#ef4444'} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Assignments */}
        <Card className="lg:col-span-2">
          <div className="px-5 pt-5"><h3 className="text-base font-semibold text-slate-900">Recent Assignments</h3></div>
          <div className="px-5 pt-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-slate-500 border-b border-slate-100">
                  <th className="text-left py-2.5">Asset</th>
                  <th className="text-left py-2.5">Assigned To</th>
                  <th className="text-left py-2.5">Start Date</th>
                  <th className="text-left py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentLoans.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="py-2.5 font-medium text-slate-900">{a.assetName}</td>
                    <td className="py-2.5 text-slate-600">{a.userName}</td>
                    <td className="py-2.5 text-slate-600">{formatDate(a.assignedDate)}</td>
                    <td className="py-2.5"><Badge status={a.status}>{a.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
