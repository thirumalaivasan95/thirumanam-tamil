// Zustand store for auth state (Section 3)
import { create } from "zustand";

interface AuthState {
  isAuthenticated: boolean;
  userId: string | null;
  profileId: string | null;
  role: string;
  setAuth: (userId: string, profileId: string | null, role: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  userId: null,
  profileId: null,
  role: "USER",
  setAuth: (userId, profileId, role) =>
    set({ isAuthenticated: true, userId, profileId, role }),
  clearAuth: () =>
    set({ isAuthenticated: false, userId: null, profileId: null, role: "USER" }),
}));
