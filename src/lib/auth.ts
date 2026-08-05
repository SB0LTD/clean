import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { auth } from "./firebase";
import { create } from "zustand";

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  initialized: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,
  initialized: false,

  initialize: () => {
    onAuthStateChanged(auth, (user) => {
      set({ user, initialized: true, loading: false });
    });
  },

  login: async (email: string, password: string) => {
    set({ loading: true, error: null });
    try {
      await signInWithEmailAndPassword(auth, email, password);
      set({ loading: false });
      return true;
    } catch (err: any) {
      const message =
        err.code === "auth/invalid-credential"
          ? "אימייל או סיסמה שגויים"
          : err.code === "auth/user-not-found"
          ? "משתמש לא נמצא"
          : err.code === "auth/too-many-requests"
          ? "יותר מדי ניסיונות, נסו שוב מאוחר יותר"
          : "שגיאה בהתחברות";
      set({ loading: false, error: message });
      return false;
    }
  },

  logout: async () => {
    await signOut(auth);
    set({ user: null });
  },
}));
