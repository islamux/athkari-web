import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FontState {
  fontSize: number;
  fontFamily: string;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  setFontFamily: (family: string) => void;
}

export const useFontStore = create<FontState>()(
  persist(
    (set) => ({
      fontSize: 16,
      fontFamily: 'amiri',
      increaseFontSize: () => set((state) => ({ fontSize: state.fontSize + 2 })),
      decreaseFontSize: () => set((state) => ({ fontSize: Math.max(12, state.fontSize - 2) })),
      setFontFamily: (family) => set({ fontFamily: family }),
    }),
    {
      name: 'font-storage',
    }
  )
);