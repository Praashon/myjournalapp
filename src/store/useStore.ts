import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type StorageMode = 'local' | 'cloud';

interface AppState {
  storageMode: StorageMode;
  setStorageMode: (mode: StorageMode) => void;
  reset: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      storageMode: 'local',
      setStorageMode: (mode) => set({ storageMode: mode }),
      reset: () => set({ storageMode: 'local' }),
    }),
    {
      name: 'writon-preferences',
    }
  )
);
