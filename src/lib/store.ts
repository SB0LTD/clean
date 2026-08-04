import { create } from "zustand";

export interface PropertyInfo {
  building?: string;
  address?: string;
  apartment?: string;
  floor?: string;
  rooms?: number;
  bathrooms?: number;
  size?: string;
  balcony?: boolean;
  notes?: string;
  coordinates?: { lat: number; lng: number };
}

export interface BookingState {
  // Step tracking
  step: number;
  
  // Property
  property: PropertyInfo;
  
  // Service
  packageId: string | null;
  additions: string[];
  
  // Schedule
  date: string | null;
  timeSlot: string | null;
  
  // Plan
  planId: string | null;
  
  // Pricing
  basePrice: number;
  additionsPrice: number;
  discount: number;
  total: number;
  
  // Meta
  isBusinessBooking: boolean;
  buildingContext: string | null;
  
  // Actions
  setStep: (step: number) => void;
  setProperty: (property: Partial<PropertyInfo>) => void;
  setPackage: (packageId: string) => void;
  toggleAddition: (addition: string) => void;
  setSchedule: (date: string, timeSlot: string) => void;
  setPlan: (planId: string | null) => void;
  setDiscount: (discount: number) => void;
  setBuildingContext: (building: string | null) => void;
  setBusinessBooking: (isBusiness: boolean) => void;
  calculateTotal: () => void;
  reset: () => void;
}

const PACKAGE_PRICES: Record<string, number> = {
  classic: 219,
  premium: 329,
  deluxe: 499,
  master: 799,
};

const ADDITION_PRICES: Record<string, number> = {
  windows: 80,
  disinfection: 120,
  repairs: 150,
  painting: 200,
  floors: 180,
  laundry: 60,
  "laundry-pickup": 40,
};

export const useBookingStore = create<BookingState>((set, get) => ({
  step: 1,
  property: {},
  packageId: null,
  additions: [],
  date: null,
  timeSlot: null,
  planId: null,
  basePrice: 0,
  additionsPrice: 0,
  discount: 0,
  total: 0,
  isBusinessBooking: false,
  buildingContext: null,

  setStep: (step) => set({ step }),
  
  setProperty: (property) => set((state) => ({ 
    property: { ...state.property, ...property } 
  })),
  
  setPackage: (packageId) => {
    set({ packageId, basePrice: PACKAGE_PRICES[packageId] || 0 });
    get().calculateTotal();
  },
  
  toggleAddition: (addition) => {
    set((state) => {
      const additions = state.additions.includes(addition)
        ? state.additions.filter((a) => a !== addition)
        : [...state.additions, addition];
      return { additions };
    });
    get().calculateTotal();
  },
  
  setSchedule: (date, timeSlot) => set({ date, timeSlot }),
  
  setPlan: (planId) => set({ planId }),
  
  setDiscount: (discount) => {
    set({ discount });
    get().calculateTotal();
  },
  
  setBuildingContext: (building) => set({ buildingContext: building }),
  
  setBusinessBooking: (isBusiness) => set({ isBusinessBooking: isBusiness }),
  
  calculateTotal: () => {
    const state = get();
    const additionsPrice = state.additions.reduce(
      (sum, a) => sum + (ADDITION_PRICES[a] || 0), 0
    );
    const subtotal = state.basePrice + additionsPrice;
    const discountAmount = subtotal * (state.discount / 100);
    const total = Math.round(subtotal - discountAmount);
    set({ additionsPrice, total });
  },
  
  reset: () => set({
    step: 1,
    property: {},
    packageId: null,
    additions: [],
    date: null,
    timeSlot: null,
    planId: null,
    basePrice: 0,
    additionsPrice: 0,
    discount: 0,
    total: 0,
    isBusinessBooking: false,
    buildingContext: null,
  }),
}));
