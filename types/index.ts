export type UserRole = 'Admin' | 'Manager' | 'Employee';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  department: string;
  avatarColor: string;
  createdAt: string;
}

export type AssetStatus = 'Available' | 'Assigned' | 'Under Maintenance' | 'Retired';
export type AssetCondition = 'New' | 'Good' | 'Fair' | 'Poor';

export interface Asset {
  id: string;
  name: string;
  serialNumber: string;
  category: string;
  brand: string;
  model: string;
  purchaseDate: string;
  purchasePrice: number;
  status: AssetStatus;
  condition: AssetCondition;
  assignedTo: string | null;
  assignedToName: string | null;
  location: string;
  notes: string;
  imageColor: string;
  imageLetter: string;
}

export type AssignmentStatus = 'Active' | 'Returned' | 'Overdue';

export interface Assignment {
  id: string;
  assetId: string;
  assetName: string;
  assetSerial: string;
  userId: string;
  userName: string;
  userEmail: string;
  assignedDate: string;
  returnDate: string | null;
  expectedReturnDate: string;
  status: AssignmentStatus;
  notes: string;
}

export type MaintenanceStatus = 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
export type MaintenanceType = 'Preventive' | 'Corrective' | 'Emergency' | 'Routine';

export interface MaintenanceRecord {
  id: string;
  assetId: string;
  assetName: string;
  assetSerial: string;
  title: string;
  type: MaintenanceType;
  status: MaintenanceStatus;
  scheduledDate: string;
  completedDate: string | null;
  cost: number;
  technician: string;
  notes: string;
  createdBy: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
