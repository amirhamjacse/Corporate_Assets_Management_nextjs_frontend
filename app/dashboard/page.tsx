'use client';

import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from 'recharts';
import Header from '@/components/layout/Header';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { useData } from '@/components/data/DataProvider';
import { formatCurrency, formatDate } from '@/lib/seed';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div style={{ animation: `fadeIn 0.4s ease-out ${delay}s both` }}>{children}</div>
  );
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function DashboardPage() {
  const { assets, assignments, maintenance } = useData();

  const totalValue = assets.reduce((s, a) => s + a.purchasePrice, 0);
  const available = assets.filter(a => a.status === 'Available').length;
  const assignedCount = assets.filter(a => a.status === 'Assigned').length;
  const underMaint = assets.filter(a => a.status === 'Under Maintenance').length;
  const retiredCount = assets.filter(a => a.status === 'Retired').length;

  const byCategory = useMemo(() => {
    const m: Record<string, number> = {};
    assets.forEach(a => m[a.category] = (m[a.category] || 0) + 1);
    return Object.entries(m).map(([name, count]) => ({ name, count }));
  }, [assets]);

  const byStatus = useMemo(() => [
    { name: 'Available', value: available },
    { name: 'Assigned', value: assignedCount },
    { name: 'Maintenance', value: underMaint },
    { name: 'Retired', value: retiredCount },
  ].filter(d => d.value > 0), [available, assignedCount, underMaint, retiredCount]);

  const upcomingMaint = maintenance.filter(m => m.status === 'Scheduled' || m.status === 'In Progress');

  const recentAssets = [...assets].sort((a, b) => b.id.localeCompare(a.id)).slice(0, 5);

  return (
    <div className="space-y-6">
      <Header title="Dashboard" breadcrumbs={[]} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Assets', value: assets.length, sub: formatCurrency(totalValue) + ' total value', color: 'bg-blue-500' },
          { label: 'Available', value: available, sub: `${Math.round(available / (assets.length || 1) * 100)}% utilization`, color: 'bg-emerald-500' },
          { label: 'Assigned', value: assignedCount, sub: `${assignments.filter(a => a.status === 'Active').length} active loans`, color: 'bg-indigo-500' },
          { label: 'Maintenance', value: underMaint, sub: `${upcomingMaint.length} upcoming`, color: 'bg-amber-500' },
        ].map((stat, i) => (
          <FadeIn key={stat.label} delay={i * 0.08}>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
                    <p className="text-xs text-slate-400 mt-1">{stat.sub}</p>
                  </div>
                  <div className={`h-10 w-10 rounded-lg ${stat.color} bg-opacity-10 flex items-center justify-center`}>
                    <span className={`h-3 w-3 rounded-full ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FadeIn delay={0.3}>
          <Card>
            <CardHeader><CardTitle>Assets by Category</CardTitle></CardHeader>
            <CardContent>
              <div className="h-56" style={{ minHeight: '14rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={byCategory} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={(p: unknown) => `${String((p as { name: string; count: number }).name)} (${String((p as { name: string; count: number }).count)})`}>
                      {byCategory.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.4}>
          <Card>
            <CardHeader><CardTitle>Status Overview</CardTitle></CardHeader>
            <CardContent>
              <div className="h-56" style={{ minHeight: '14rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byStatus}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
                    <Tooltip />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      {byStatus.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FadeIn delay={0.5}>
          <Card>
            <CardHeader><CardTitle>Total Asset Value (USD)</CardTitle></CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-slate-900">{formatCurrency(totalValue)}</p>
              <p className="text-sm text-slate-500 mt-1">{byStatus.length} status categories tracked</p>
              <div className="mt-4 space-y-2">
                {byStatus.map(s => (
                  <div key={s.name} className="flex justify-between items-center">
                    <Badge status={s.name}>{s.name}</Badge>
                    <span className="text-sm text-slate-600">{s.value} items</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.6}>
          <Card>
            <CardHeader><CardTitle>Upcoming Maintenance</CardTitle></CardHeader>
            <CardContent>
              {upcomingMaint.length === 0 ? (
                <p className="text-sm text-slate-400 py-4 text-center">No upcoming maintenance</p>
              ) : (
                <div className="space-y-3">
                  {upcomingMaint.slice(0, 5).map(m => (
                    <div key={m.id} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${m.status === 'In Progress' ? 'bg-amber-100' : 'bg-blue-100'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={m.status === 'In Progress' ? '#d97706' : '#2563eb'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">{m.title}</p>
                        <p className="text-xs text-slate-500">{m.assetName} | {formatDate(m.scheduledDate)}</p>
                      </div>
                      <Badge status={m.status}>{m.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.7}>
          <Card>
            <CardHeader><CardTitle>Recent Assets</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentAssets.map(a => (
                  <div key={a.id} className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 text-white" style={{ background: a.imageColor }}>
                      {a.imageLetter}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{a.name}</p>
                      <p className="text-xs text-slate-500 truncate">{a.serialNumber} | {a.category}</p>
                    </div>
                    <Badge status={a.status} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
