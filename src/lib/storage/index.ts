import { useStore } from '@/store/useStore';
import { dexieAdapter } from './dexie';
import { supabaseAdapter } from './supabase';
import { StorageAdapter } from './interface';

export const getStorage = (): StorageAdapter => {
  const mode = useStore.getState().storageMode;

  if (mode === 'cloud') {
    return supabaseAdapter;
  }
  
  // Default to local if unset or explicitly local
  return dexieAdapter;
};
