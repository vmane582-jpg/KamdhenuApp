export type TabId =
  | 'home'
  | 'trips'
  | 'diesel'
  | 'payments'
  | 'setup'
  | 'reports'
  | 'backup';

export type DieselType =
  | 'Hyva Diesel'
  | 'Excavator Diesel'
  | 'Drill Machine Diesel';

export interface Vehicle {
  number: string;
  capacity: number;
}

export interface TripRecord {
  id: number;
  company: string;
  vehicle: string;
  date: string;
  count: number;
  brass: number;
  rate: number;
  bill: number;
}

export interface DieselRecord {
  id: number;
  type: DieselType;
  company: string;
  vehicle: string;
  date: string;
  litres: number;
  rate: number;
  amount: number;
}

export interface PaymentRecord {
  id: number;
  company: string;
  date: string;
  amount: number;
  note: string;
}

export interface MiningDatabase {
  companies: string[];
  vehicles: Vehicle[];
  trips: TripRecord[];
  diesel: DieselRecord[];
  payments: PaymentRecord[];
}

export interface BusinessTotals {
  bill: number;
  diesel: number;
  paid: number;
  brass: number;
  trips: number;
  balance: number;
}

export interface FeedbackMessage {
  text: string;
  tone: 'success' | 'error';
}

export interface ConfirmRequest {
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
}
