import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'truck_owner' | 'transporter' | 'mine_owner';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  address: string;
  role: UserRole;
  kycVerified: boolean;
  idType?: string;
  idNumber?: string;
}

export interface Request {
  id: string;
  createdBy: string;
  createdByName: string;
  createdAt: number;
  pickupLocation: string;
  dropLocation: string;
  material: string;
  quantity: string;
  ratePerTon: string;
  status: 'pending' | 'accepted' | 'rejected';
  assignedTo?: string;
  assignedToName?: string;
}

export interface DeliveryOrder {
  id: string;
  requestId: string;
  doNumber: string;
  createdAt: number;
  status: 'created' | 'loaded' | 'in_transit' | 'delivered';
  pickupLocation: string;
  dropLocation: string;
  material: string;
  quantity: string;
  truckOwner: string;
  truckOwnerName: string;
  transporter: string;
  transporterName: string;
  qrCode?: string;
}

export interface ChatMessage {
  id: string;
  doId: string;
  senderId: string;
  senderName: string;
  message: string;
  timestamp: number;
}

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'minechain-storage',
    }
  )
);

