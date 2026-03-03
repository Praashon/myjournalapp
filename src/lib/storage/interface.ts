import { Entry, AIConversation } from '../types';

export interface StorageAdapter {
  getEntry(id: string): Promise<Entry | null>;
  getEntries(limit?: number, offset?: number): Promise<Entry[]>;
  saveEntry(entry: Entry): Promise<void>;
  deleteEntry(id: string): Promise<void>;
  
  saveAIConversation(conversation: AIConversation): Promise<void>;
  getAIConversations(entryId?: string): Promise<AIConversation[]>;
}
