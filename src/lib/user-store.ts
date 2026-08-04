import { create } from "zustand";

// ─── Types ─────────────────────────────────────────────────────────
export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface SavedBooking {
  id: string;
  packageId: string;
  packageName: string;
  additions: string[];
  date: string;
  timeSlot: string;
  building: string;
  address: string;
  apartment: string;
  floor: string;
  rooms: number;
  total: number;
  status: "completed" | "pending" | "cancelled";
  couponCode: string | null;
  createdAt: string;
}

export interface SavedProperty {
  id: string;
  address: string;
  building?: string;
  apartment?: string;
  floor?: string;
  rooms?: number;
  bathrooms?: number;
  size?: string;
  balcony?: boolean;
  coordinates?: { lat: number; lng: number };
}

interface UserState {
  // Auth
  isAuthenticated: boolean;
  user: UserProfile | null;

  // Data
  bookings: SavedBooking[];
  properties: SavedProperty[];

  // Actions
  initialize: () => void;
  register: (profile: UserProfile) => void;
  login: (email: string) => boolean;
  logout: () => void;
  addBooking: (booking: Omit<SavedBooking, "id" | "createdAt">) => void;
  addProperty: (property: Omit<SavedProperty, "id">) => void;
}

const STORAGE_KEY = "sb0clean_user";
const BOOKINGS_KEY = "sb0clean_bookings";
const PROPERTIES_KEY = "sb0clean_properties";

export const useUserStore = create<UserState>((set, get) => ({
  isAuthenticated: false,
  user: null,
  bookings: [],
  properties: [],

  initialize: () => {
    if (typeof window === "undefined") return;

    const userJson = localStorage.getItem(STORAGE_KEY);
    const bookingsJson = localStorage.getItem(BOOKINGS_KEY);
    const propertiesJson = localStorage.getItem(PROPERTIES_KEY);

    const user = userJson ? JSON.parse(userJson) : null;
    const bookings = bookingsJson ? JSON.parse(bookingsJson) : [];
    const properties = propertiesJson ? JSON.parse(propertiesJson) : [];

    set({
      isAuthenticated: !!user,
      user,
      bookings,
      properties,
    });
  },

  register: (profile) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    set({ isAuthenticated: true, user: profile });
  },

  login: (email) => {
    const userJson = localStorage.getItem(STORAGE_KEY);
    if (!userJson) return false;
    const user = JSON.parse(userJson);
    if (user.email === email) {
      set({ isAuthenticated: true, user });
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ isAuthenticated: false, user: null });
  },

  addBooking: (booking) => {
    const newBooking: SavedBooking = {
      ...booking,
      id: `SB0-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
    const bookings = [...get().bookings, newBooking];
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    set({ bookings });
  },

  addProperty: (property) => {
    const existing = get().properties;
    // Don't duplicate same address
    const exists = existing.find((p) => p.address === property.address && p.apartment === property.apartment);
    if (exists) return;

    const newProperty: SavedProperty = {
      ...property,
      id: `prop_${Date.now()}`,
    };
    const properties = [...existing, newProperty];
    localStorage.setItem(PROPERTIES_KEY, JSON.stringify(properties));
    set({ properties });
  },
}));
