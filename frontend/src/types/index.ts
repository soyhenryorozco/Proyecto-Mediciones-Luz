export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'user' | 'viewer';
  isActive: boolean;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  meterSerialNumber?: string;
  meterType: 'monofasico' | 'trifasico';
  isActive: boolean;
  description?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Consumption {
  id: string;
  locationId: string;
  // Monofásico
  voltage?: number;
  current?: number;
  power?: number;
  energy?: number;
  powerFactor?: number;
  // Trifásico
  voltageL1?: number;
  voltageL2?: number;
  voltageL3?: number;
  currentL1?: number;
  currentL2?: number;
  currentL3?: number;
  powerL1?: number;
  powerL2?: number;
  powerL3?: number;
  totalPower?: number;
  frequency?: number;
  source?: string;
  timestamp: string;
}

export interface Expense {
  id: string;
  locationId: string;
  energyConsumed: number;
  costPerKwh: number;
  totalCost: number;
  taxes?: number;
  additionalCharges?: number;
  finalAmount: number;
  periodStart: string;
  periodEnd: string;
  status: 'pending' | 'paid' | 'overdue';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  phone?: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}


