'use client';

import { cn } from '@/lib/utils';

const STATUS_MAP: Record<string, string> = {
  Available: 'bg-green-100 text-green-700 ring-green-200',
  Assigned: 'bg-blue-100 text-blue-700 ring-blue-200',
  'Under Maintenance': 'bg-amber-100 text-amber-700 ring-amber-200',
  Retired: 'bg-slate-200 text-slate-700 ring-slate-300',
  Active: 'bg-green-100 text-green-700 ring-green-200',
  Returned: 'bg-slate-100 text-slate-700 ring-slate-200',
  Overdue: 'bg-red-100 text-red-700 ring-red-200',
  New: 'bg-emerald-100 text-emerald-700 ring-emerald-200',
  Good: 'bg-green-100 text-green-700 ring-green-200',
  Fair: 'bg-amber-100 text-amber-700 ring-amber-200',
  Poor: 'bg-red-100 text-red-700 ring-red-200',
  Scheduled: 'bg-blue-100 text-blue-700 ring-blue-200',
  'In Progress': 'bg-amber-100 text-amber-700 ring-amber-200',
  Completed: 'bg-green-100 text-green-700 ring-green-200',
  Cancelled: 'bg-red-100 text-red-700 ring-red-200',
  Admin: 'bg-purple-100 text-purple-700 ring-purple-200',
  Manager: 'bg-indigo-100 text-indigo-700 ring-indigo-200',
  Employee: 'bg-slate-100 text-slate-700 ring-slate-200',
};

export default function Badge({ children, status, className }: { children?: React.ReactNode; status?: string; className?: string }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset',
      status ? STATUS_MAP[status] || 'bg-slate-100 text-slate-700 ring-slate-200' : 'bg-slate-100 text-slate-700 ring-slate-200',
      className
    )}>
      {children}
    </span>
  );
}
