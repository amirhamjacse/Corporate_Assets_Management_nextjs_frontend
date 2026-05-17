'use client';

import { createContext, useContext, useState, useCallback, useRef, type ReactNode, useEffect } from 'react';
import type { Asset, Assignment, AssignmentStatus, MaintenanceRecord } from '@/types';
import { SEED_ASSETS, SEED_ASSIGNMENTS, SEED_MAINTENANCE } from '@/lib/seed';

interface DataContextType {
  assets: Asset[];
  assignments: Assignment[];
  maintenance: MaintenanceRecord[];
  addAsset: (asset: Asset) => void;
  updateAsset: (id: string, data: Partial<Asset>) => void;
  deleteAsset: (id: string) => void;
  addAssignment: (a: Assignment) => void;
  returnAssignment: (id: string) => void;
  addMaintenance: (m: MaintenanceRecord) => void;
  updateMaintenance: (id: string, data: Partial<MaintenanceRecord>) => void;
  deleteMaintenance: (id: string) => void;
  completeMaintenance: (id: string) => void;
}

const DataContext = createContext<DataContextType | null>(null);

function load<T>(key: string, seed: T[]): T[] {
  if (typeof window === 'undefined') return seed;
  const stored = localStorage.getItem(key);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(key, JSON.stringify(seed));
  return seed;
}

function save<T>(key: string, val: T[]) {
  if (typeof window !== 'undefined') localStorage.setItem(key, JSON.stringify(val));
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [assets, setAssets] = useState<Asset[]>(() => load('cam_assets', SEED_ASSETS));
  const [assignments, setAssignments] = useState<Assignment[]>(() => load('cam_assignments', SEED_ASSIGNMENTS));
  const [maintenance, setMaintenance] = useState<MaintenanceRecord[]>(() => load('cam_maintenance', SEED_MAINTENANCE));
  const prevAssignmentsRef = useRef<string>('');

  // Reconcile asset status based on assignment changes
  useEffect(() => {
    const assignmentsKey = JSON.stringify(assignments);
    if (assignmentsKey === prevAssignmentsRef.current) return;
    prevAssignmentsRef.current = assignmentsKey;
    setAssets(prev => {
      const updatedAssets = prev.map(a => {
        const active = assignments.find(as => as.assetId === a.id && as.status === 'Active');
        if (active) {
          return { ...a, status: 'Assigned', assignedTo: active.userId, assignedToName: active.userName } as Asset;
        }
        if (a.status === 'Assigned' && !active) {
          return { ...a, status: 'Available', assignedTo: null, assignedToName: null } as Asset;
        }
        return a;
      });
      save('cam_assets', updatedAssets);
      return updatedAssets;
    });
  }, [assignments]);

  const addAsset = useCallback((asset: Asset) => {
    setAssets(prev => { const next = [...prev, asset]; save('cam_assets', next); return next; });
  }, []);
  const updateAsset = useCallback((id: string, data: Partial<Asset>) => {
    setAssets(prev => { const next = prev.map(a => a.id === id ? { ...a, ...data } as Asset : a); save('cam_assets', next); return next; });
  }, []);
  const deleteAsset = useCallback((id: string) => {
    setAssets(prev => { const next = prev.filter(a => a.id !== id); save('cam_assets', next); return next; });
  }, []);

  const addAssignment = useCallback((a: Assignment) => {
    setAssignments(prev => { const next = [...prev, a]; save('cam_assignments', next); return next; });
  }, []);

  const returnAssignment = useCallback((id: string) => {
    setAssignments(prev => {
      const next = prev.map(a => a.id === id ? { ...a, status: 'Returned' as AssignmentStatus, returnDate: new Date().toISOString().split('T')[0] } : a);
      save('cam_assignments', next);
      return next;
    });
  }, []);

  const addMaintenance = useCallback((m: MaintenanceRecord) => {
    setMaintenance(prev => { const next = [...prev, m]; save('cam_maintenance', next); return next; });
  }, []);
  const updateMaintenance = useCallback((id: string, data: Partial<MaintenanceRecord>) => {
    setMaintenance(prev => { const next = prev.map(m => m.id === id ? { ...m, ...data } as MaintenanceRecord : m); save('cam_maintenance', next); return next; });
  }, []);
  const deleteMaintenance = useCallback((id: string) => {
    setMaintenance(prev => { const next = prev.filter(m => m.id !== id); save('cam_maintenance', next); return next; });
  }, []);
  const completeMaintenance = useCallback((id: string) => {
    setMaintenance(prev => {
      const next = prev.map(m => m.id === id ? { ...m, status: 'Completed', completedDate: new Date().toISOString().split('T')[0] } as MaintenanceRecord : m);
      save('cam_maintenance', next);
      return next;
    });
  }, []);

  return (
    <DataContext.Provider value={{ assets, assignments, maintenance, addAsset, updateAsset, deleteAsset, addAssignment, returnAssignment, addMaintenance, updateMaintenance, deleteMaintenance, completeMaintenance }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
