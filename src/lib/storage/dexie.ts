import Dexie, { Table } from 'dexie';
import { Entry, AIConversation } from '../types';
import { StorageAdapter } from './interface';

export class LocalDatabase extends Dexie {
  entries!: Table<Entry, string>;
  conversations!: Table<AIConversation, string>;

  constructor() {
    super('WritOnLocalDB');
    this.version(1).stores({
      entries: 'id, date, created_at, mood, is_stuck, *tags',
      conversations: 'id, entry_id, created_at',
    });
  }
}

const db = new LocalDatabase();

export const dexieAdapter: StorageAdapter = {
  getEntry: async (id: string) => {
    return (await db.entries.get(id)) || null;
  },
  
  getEntries: async (limit = 50, offset = 0) => {
    return await db.entries.orderBy('created_at').reverse().offset(offset).limit(limit).toArray();
  },
  
  saveEntry: async (entry: Entry) => {
    await db.entries.put(entry);
  },
  
  deleteEntry: async (id: string) => {
    await db.entries.delete(id);
  },
  
  saveAIConversation: async (conversation: AIConversation) => {
    await db.conversations.put(conversation);
  },
  
  getAIConversations: async (entryId?: string) => {
    if (entryId) {
      return await db.conversations.where({ entry_id: entryId }).toArray();
    }
    return await db.conversations.orderBy('created_at').reverse().toArray();
  }
};
