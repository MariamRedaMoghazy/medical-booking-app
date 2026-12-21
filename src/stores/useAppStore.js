import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Global store: favorite doctors + simple profile data
export const useAppStore = create(
  persist(
    (set) => ({
      // Define State + Initial Value
      favorites: [],
      profile: {
        name: 'Mariam Reda',
        email: 'mariam@test.com',
        phone: '01012345678',
      },

      // The Actions: functions describe how to change state (using set)
      toggleFavorite: (doctorId) =>
        set((prev) => ({
          favorites: prev.favorites.includes(doctorId)
            ? prev.favorites.filter((id) => id !== doctorId)
            : [...prev.favorites, doctorId],
        })),

      setProfile: (profile) => set({ profile }),
    }),
    { name: 'medical-app-store' },
  ),
);
