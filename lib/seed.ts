import type { User, Asset, Assignment, MaintenanceRecord } from '@/types';

export const SEED_USERS: User[] = [
  { id: 'u1', name: 'Admin User', email: 'admin@corp.com', password: 'admin123', role: 'Admin', department: 'IT', avatarColor: '#3b82f6', createdAt: '2025-01-01' },
  { id: 'u2', name: 'Sarah Johnson', email: 'sarah.j@corp.com', password: 'manager123', role: 'Manager', department: 'Marketing', avatarColor: '#8b5cf6', createdAt: '2025-01-15' },
  { id: 'u3', name: 'Mike Chen', email: 'mike.c@corp.com', password: 'emp123', role: 'Employee', department: 'Engineering', avatarColor: '#10b981', createdAt: '2025-02-01' },
  { id: 'u4', name: 'Priya Patel', email: 'priya.p@corp.com', password: 'emp123', role: 'Employee', department: 'Finance', avatarColor: '#f59e0b', createdAt: '2025-02-15' },
  { id: 'u5', name: 'James Wilson', email: 'james.w@corp.com', password: 'emp123', role: 'Employee', department: 'Engineering', avatarColor: '#ec4899', createdAt: '2025-03-10' },
  { id: 'u6', name: 'Tech Dept', email: 'tech@corp.com', password: 'tech123', role: 'Manager', department: 'Technical Support', avatarColor: '#06b6d4', createdAt: '2025-01-20' },
];

export const SEED_ASSETS: Asset[] = [
  { id: 'a1', name: 'MacBook Pro 16"', serialNumber: 'MBP2024-001', category: 'Laptops', brand: 'Apple', model: 'MacBook Pro 16" M3', purchaseDate: '2024-01-15', purchasePrice: 2499, status: 'Assigned', condition: 'New', assignedTo: 'u3', assignedToName: 'Mike Chen', location: 'Engineering Floor - Bay 4', notes: 'Primary development machine', imageColor: '#e0e7ff', imageLetter: 'M' },
  { id: 'a2', name: 'Dell XPS 15', serialNumber: 'DXP2024-002', category: 'Laptops', brand: 'Dell', model: 'XPS 15 9530', purchaseDate: '2024-02-01', purchasePrice: 1899, status: 'Available', condition: 'Good', assignedTo: null, assignedToName: null, location: 'IT Storage - Rack A', notes: '', imageColor: '#dbeafe', imageLetter: 'D' },
  { id: 'a3', name: 'Canon EOS R5', serialNumber: 'CER2024-003', category: 'Cameras', brand: 'Canon', model: 'EOS R5', purchaseDate: '2024-03-10', purchasePrice: 3899, status: 'Available', condition: 'New', assignedTo: null, assignedToName: null, location: 'Media Room - Shelf 1', notes: 'Marketing content creation camera', imageColor: '#fce7f3', imageLetter: 'C' },
  { id: 'a4', name: 'Herman Miller Chair', serialNumber: 'HMC2024-004', category: 'Furniture', brand: 'Herman Miller', model: 'Aeron', purchaseDate: '2024-01-20', purchasePrice: 1595, status: 'Assigned', condition: 'Good', assignedTo: 'u5', assignedToName: 'James Wilson', location: 'Engineering Floor - Bay 2', notes: 'Ergonomic office chair', imageColor: '#d1fae5', imageLetter: 'H' },
  { id: 'a5', name: 'Projector 4K', serialNumber: 'PRJ2024-005', category: 'Audio/Video Equipment', brand: 'Epson', model: 'EB-2255', purchaseDate: '2024-04-05', purchasePrice: 2500, status: 'Available', condition: 'Good', assignedTo: null, assignedToName: null, location: 'Conference Room B', notes: 'Used for team presentations', imageColor: '#fef3c7', imageLetter: 'P' },
  { id: 'a6', name: 'iPad Pro 12.9"', serialNumber: 'IPA2024-006', category: 'Tablets', brand: 'Apple', model: 'iPad Pro 12.9" M2', purchaseDate: '2024-02-15', purchasePrice: 1099, status: 'Assigned', condition: 'New', assignedTo: 'u4', assignedToName: 'Priya Patel', location: 'Finance Dept - Desk 3', notes: 'Used for financial reports review', imageColor: '#ede9fe', imageLetter: 'i' },
  { id: 'a7', name: 'Brother Laser Printer', serialNumber: 'BLP2024-007', category: 'Printers', brand: 'Brother', model: 'MFC-L8900CDW', purchaseDate: '2023-11-01', purchasePrice: 699, status: 'Under Maintenance', condition: 'Fair', assignedTo: null, assignedToName: null, location: 'Print Room', notes: 'Toner replacement overdue', imageColor: '#ddd6fe', imageLetter: 'B' },
  { id: 'a8', name: 'Logitech Conference Cam', serialNumber: 'LCC2024-008', category: 'Audio/Video Equipment', brand: 'Logitech', model: 'Rally Bar', purchaseDate: '2024-03-25', purchasePrice: 1299, status: 'Available', condition: 'New', assignedTo: null, assignedToName: null, location: 'Conference Room A', notes: 'HD video conferencing system', imageColor: '#ccfbf1', imageLetter: 'L' },
  { id: 'a9', name: 'ThinkPad X1 Carbon', serialNumber: 'TPX2023-009', category: 'Laptops', brand: 'Lenovo', model: 'ThinkPad X1 Carbon Gen 10', purchaseDate: '2023-06-15', purchasePrice: 1650, status: 'Retired', condition: 'Poor', assignedTo: null, assignedToName: null, location: 'IT Storage - Disposal', notes: 'Battery degraded, replacement not cost-effective', imageColor: '#f1f5f9', imageLetter: 'T' },
  { id: 'a10', name: 'Apple Watch Ultra 2', serialNumber: 'AWU2024-010', category: 'Wearables', brand: 'Apple', model: 'Watch Ultra 2', purchaseDate: '2024-05-01', purchasePrice: 799, status: 'Available', condition: 'New', assignedTo: null, assignedToName: null, location: 'IT Storage - Shelf B', notes: 'For field staff safety', imageColor: '#e0f2fe', imageLetter: 'A' },
  { id: 'a11', name: 'Ergonomic Standing Desk', serialNumber: 'ESD2024-011', category: 'Furniture', brand: 'Uplift', model: 'V2 Standing Desk', purchaseDate: '2024-01-30', purchasePrice: 1299, status: 'Available', condition: 'New', assignedTo: null, assignedToName: null, location: 'IT Storage - Warehouse', notes: 'Adjustable height', imageColor: '#fef9c3', imageLetter: 'E' },
  { id: 'a12', name: 'Sony WH-1000XM5', serialNumber: 'SWM2024-012', category: 'Audio Equipment', brand: 'Sony', model: 'WH-1000XM5', purchaseDate: '2024-04-20', purchasePrice: 349, status: 'Assigned', condition: 'New', assignedTo: 'u3', assignedToName: 'Mike Chen', location: 'Engineering Floor - Bay 4', notes: 'Noise-cancelling headphones', imageColor: '#f3e8ff', imageLetter: 'S' },
  { id: 'a13', name: 'Canon Maxify iB4160', serialNumber: 'CMI2023-013', category: 'Printers', brand: 'Canon', model: 'MAXIFY iB4160', purchaseDate: '2023-08-10', purchasePrice: 599, status: 'Available', condition: 'Good', assignedTo: null, assignedToName: null, location: 'Print Room', notes: 'Office printer', imageColor: '#ffedd5', imageLetter: 'C' },
  { id: 'a14', name: 'LG UltraFine 5K', serialNumber: 'LUF2024-014', category: 'Monitors', brand: 'LG', model: '27MD5KL', purchaseDate: '2024-02-20', purchasePrice: 1499, status: 'Available', condition: 'New', assignedTo: null, assignedToName: null, location: 'IT Storage', notes: '5K retina display', imageColor: '#ecfccb', imageLetter: 'L' },
];

export const SEED_ASSIGNMENTS: Assignment[] = [
  { id: 'as1', assetId: 'a1', assetName: 'MacBook Pro 16"', assetSerial: 'MBP2024-001', userId: 'u3', userName: 'Mike Chen', userEmail: 'mike.c@corp.com', assignedDate: '2024-03-15', returnDate: null, expectedReturnDate: '2025-03-15', status: 'Active', notes: 'Onboarding assignment' },
  { id: 'as2', assetId: 'a4', assetName: 'Herman Miller Chair', assetSerial: 'HMC2024-004', userId: 'u5', userName: 'James Wilson', userEmail: 'james.w@corp.com', assignedDate: '2024-04-01', returnDate: null, expectedReturnDate: '2025-04-01', status: 'Active', notes: 'Team relocation' },
  { id: 'as3', assetId: 'a6', assetName: 'iPad Pro 12.9"', assetSerial: 'IPA2024-006', userId: 'u4', userName: 'Priya Patel', userEmail: 'priya.p@corp.com', assignedDate: '2024-05-10', returnDate: null, expectedReturnDate: '2025-05-10', status: 'Active', notes: 'Finance review tool' },
  { id: 'as4', assetId: 'a12', assetName: 'Sony WH-1000XM5', assetSerial: 'SWM2024-012', userId: 'u3', userName: 'Mike Chen', userEmail: 'mike.c@corp.com', assignedDate: '2024-06-01', returnDate: null, expectedReturnDate: '2025-06-01', status: 'Active', notes: 'Engineering team headset' },
];

export const SEED_MAINTENANCE: MaintenanceRecord[] = [
  { id: 'm1', assetId: 'a7', assetName: 'Brother Laser Printer', assetSerial: 'BLP2024-007', title: 'Toner Replacement & Drums Check', type: 'Corrective', status: 'In Progress', scheduledDate: '2025-06-01', completedDate: null, cost: 450, technician: 'Tech Dept', notes: 'Toner depleted, drums replaced', createdBy: 'u1' },
  { id: 'm2', assetId: 'a1', assetName: 'MacBook Pro 16"', assetSerial: 'MBP2024-001', title: 'Quarterly Battery Health Check', type: 'Preventive', status: 'Scheduled', scheduledDate: '2025-07-15', completedDate: null, cost: 0, technician: 'Tech Dept', notes: 'Routine health check', createdBy: 'u1' },
  { id: 'm3', assetId: 'a3', assetName: 'Canon EOS R5', assetSerial: 'CER2024-003', title: 'Sensor & Lens Cleaning', type: 'Routine', status: 'Scheduled', scheduledDate: '2025-08-01', completedDate: null, cost: 200, technician: 'Canon Service', notes: 'Regular sensor calibration', createdBy: 'u2' },
  { id: 'm4', assetId: 'a5', assetName: 'Projector 4K', assetSerial: 'PRJ2024-005', title: 'Lamp Replacement', type: 'Preventive', status: 'Completed', scheduledDate: '2025-04-01', completedDate: '2025-04-05', cost: 350, technician: 'Epson Service', notes: 'Lamp replaced, works perfectly', createdBy: 'u1' },
  { id: 'm5', assetId: 'a14', assetName: 'LG UltraFine 5K', assetSerial: 'LUF2024-014', title: 'Dead Pixel Inspection', type: 'Corrective', status: 'Completed', scheduledDate: '2025-04-20', completedDate: '2025-04-22', cost: 0, technician: 'Tech Dept', notes: 'Minor dead pixel, within warranty', createdBy: 'u6' },
];

export const ASSET_CATEGORIES = ['Laptops', 'Monitors', 'Printers', 'Cameras', 'Tablets', 'Furniture', 'Audio Equipment', 'Audio/Video Equipment', 'Wearables', 'Servers', 'Networking', 'Software Licenses', 'Other'];
export const DEPARTMENTS = ['IT', 'Engineering', 'Marketing', 'Finance', 'HR', 'Sales', 'Operations', 'Legal', 'Technical Support'];
export const ASSET_STATUSES = ['Available', 'Assigned', 'Under Maintenance', 'Retired'];
export const ASSET_CONDITIONS = ['New', 'Good', 'Fair', 'Poor'];
export const MAINTENANCE_TYPES = ['Preventive', 'Corrective', 'Emergency', 'Routine'];
export const MAINTENANCE_STATUSES = ['Scheduled', 'In Progress', 'Completed', 'Cancelled'];

export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

export function formatDate(dateStr: string | null): string {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
