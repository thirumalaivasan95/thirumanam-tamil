import { create } from "zustand";
import type { Community, Religion, Education, Occupation, MaritalStatus, Raasi, Nakshatra, BodyType, ComplexionType, Diet, SmokingHabit, DrinkingHabit } from "@prisma/client";

interface SearchFilters {
  gender: "MALE" | "FEMALE";
  ageFrom: number;
  ageTo: number;
  heightFrom?: number;
  heightTo?: number;
  religion?: Religion[];
  community?: Community[];
  education?: Education[];
  occupation?: Occupation[];
  state?: string[];
  district?: string[];
  city?: string[];
  maritalStatus?: MaritalStatus[];
  raasi?: Raasi[];
  nakshatra?: Nakshatra[];
  bodyType?: BodyType[];
  complexion?: ComplexionType[];
  diet?: Diet[];
  smoking?: SmokingHabit[];
  drinking?: DrinkingHabit[];
  withPhoto: boolean;
  isVerified?: boolean;
  isPremium?: boolean;
  lastActiveWithin?: string;
  sortBy: string;
  page: number;
  limit: number;
}

interface SearchState {
  filters: SearchFilters;
  setFilter: <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => void;
  resetFilters: () => void;
  setPage: (page: number) => void;
}

const defaultFilters: SearchFilters = {
  gender: "FEMALE",
  ageFrom: 21,
  ageTo: 35,
  withPhoto: true,
  sortBy: "RELEVANCE",
  page: 1,
  limit: 20,
};

export const useSearchStore = create<SearchState>((set) => ({
  filters: { ...defaultFilters },
  setFilter: (key, value) =>
    set((s) => ({ filters: { ...s.filters, [key]: value, page: 1 } })),
  resetFilters: () => set({ filters: { ...defaultFilters } }),
  setPage: (page) => set((s) => ({ filters: { ...s.filters, page } })),
}));
