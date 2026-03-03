import { createClient } from '@supabase/supabase-js';
import { useStore } from '@/store/useStore';
import { Entry, AIConversation } from '../types';
import { StorageAdapter } from './interface';

// Helper to get fresh client with user credentials
const getSupabaseClient = () => {
  const { supabaseUrl, supabaseKey } = useStore.getState();
  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase credentials not configured.');
  }
  return createClient(supabaseUrl, supabaseKey);
};

export const supabaseAdapter: StorageAdapter = {
  getEntry: async (id: string) => {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.from('entries').select('*').eq('id', id).single();
    if (error && error.code !== 'PGRST116') throw error;
    return data as Entry | null;
  },

  getEntries: async (limit = 50, offset = 0) => {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('entries')
      .select('*')
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);
    
    if (error) throw error;
    return (data || []) as Entry[];
  },

  saveEntry: async (entry: Entry) => {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from('entries').upsert(entry);
    if (error) throw error;
  },

  deleteEntry: async (id: string) => {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from('entries').delete().eq('id', id);
    if (error) throw error;
  },

  saveAIConversation: async (conversation: AIConversation) => {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from('conversations').upsert({
      id: conversation.id,
      entry_id: conversation.entry_id,
      created_at: conversation.created_at,
      messages: conversation.messages, // Store JSON array directly
    });
    if (error) throw error;
  },

  getAIConversations: async (entryId?: string) => {
    const supabase = getSupabaseClient();
    let query = supabase.from('conversations').select('*').order('created_at', { ascending: false });
    
    if (entryId) {
      query = query.eq('entry_id', entryId);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return (data || []) as AIConversation[];
  }
};
