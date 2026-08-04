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
  couponCode: string | null;
  couponDiscount: number;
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
  setCoupon: (code: string | null, discount: number) => void;
  setBuildingContext: (building: string | null) => void;
  setBusinessBooking: (isBusiness: boolean) => void;
  calculateTotal: () => void;
  reset: () => void;
}

// Base prices per package (for a standard 3-4 room apartment)
const PACKAGE_BASE_PRICES: Record<string, number> = {
  classic: 219,
  premium: 329,
  deluxe: 499,
  master: 799,
};

// Price multiplier by property size
function getSizeMultiplier(rooms?: number, size?: string): number {
  // If rooms specified, scale from that
  if (rooms) {
    if (rooms <= 2) return 0.85;
    if (rooms === 3) return 0.95;
    if (rooms === 4) return 1.0; // Base price is calibrated for 4 rooms
    if (rooms === 5) return 1.15;
    if (rooms === 6) return 1.3;
    if (rooms === 7) return 1.45;
    if (rooms >= 8) return 1.6;
  }

  // Fallback to size string
  if (size) {
    if (size === "small") return 0.85;
    if (size === "medium") return 1.0;
    if (size === "large") return 1.2;
    if (size === "xlarge") return 1.5;
  }

  // Default — assume standard 3-4 room apartment
  return 1.0;
}

const ADDITION_PRICES: Record<string, number> = {
  windows: 80,
  disinfection: 120,
  repairs: 150,
  painting: 200,
  floors: 180,
  laundry: 60,
  "laundry-pickup": 40,
};

// Valid coupon codes
export const COUPON_CODES: Record<string, { discount: number; label: string }> = {
  SB0FREE: { discount: 100, label: "SB0 Employees & Prime Guests — 100% off" },
  SB0ICITY: { discount: 20, label: "Itzhak City Residents — 20% off" },
  SB0LEO: { discount: 10, label: "Leonardo Residents — 10% off" },
};

export function validateCoupon(code: string): { valid: boolean; discount: number; label: string } {
  const upper = code.trim().toUpperCase();
  const coupon = COUPON_CODES[upper];
  if (coupon) {
    return { valid: true, discount: coupon.discount, label: coupon.label };
  }
  return { valid: false, discount: 0, label: "" };
}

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
  couponCode: null,
  couponDiscount: 0,
  total: 0,
  isBusinessBooking: false,
  buildingContext: null,

  setStep: (step) => set({ step }),

  setProperty: (property) => {
    set((state) => ({
      property: { ...state.property, ...property },
    }));
    // Recalculate when property changes (rooms affect price)
    setTimeout(() => get().calculateTotal(), 0);
  },

  setPackage: (packageId) => {
    const state = get();
    const multiplier = getSizeMultiplier(state.property.rooms, state.property.size);
    const basePrice = Math.round(PACKAGE_BASE_PRICES[packageId] * multiplier);
    set({ packageId, basePrice });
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

  setCoupon: (code, discount) => {
    set({ couponCode: code, couponDiscount: discount });
    get().calculateTotal();
  },

  setBuildingContext: (building) => set({ buildingContext: building }),

  setBusinessBooking: (isBusiness) => set({ isBusinessBooking: isBusiness }),

  calculateTotal: () => {
    const state = get();

    // Recalculate base price with room multiplier
    let basePrice = state.basePrice;
    if (state.packageId && state.property.rooms) {
      const multiplier = getSizeMultiplier(state.property.rooms, state.property.size);
      basePrice = Math.round(PACKAGE_BASE_PRICES[state.packageId] * multiplier);
    }

    const additionsPrice = state.additions.reduce(
      (sum, a) => sum + (ADDITION_PRICES[a] || 0),
      0
    );
    const subtotal = basePrice + additionsPrice;

    // Apply the higher discount: building context OR coupon (not stacking)
    const effectiveDiscount = Math.max(state.discount, state.couponDiscount);

    // Special case: 100% discount (SB0FREE)
    const total = effectiveDiscount >= 100 ? 0 : Math.round(subtotal * (1 - effectiveDiscount / 100));

    set({ basePrice, additionsPrice, total });
  },

  reset: () =>
    set({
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
      couponCode: null,
      couponDiscount: 0,
      total: 0,
      isBusinessBooking: false,
      buildingContext: null,
    }),
}));
