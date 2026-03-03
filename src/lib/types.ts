export type Mood = 'Amazing' | 'Good' | 'Neutral' | 'Tough' | 'Awful';

export interface Entry {
  id: string;
  created_at: string;
  updated_at: string;
  date: string;
  day_in_life: string;
  work_tasks: string;
  mood: Mood;
  mood_reason: string;
  reflections: string;
  stuck_moments: string;
  is_stuck?: boolean;
  tags: string[];
}

// AI conversations are linked to specific entries or are global
export interface AIConversation {
  id: string;
  entry_id: string | null; // null if global
  created_at: string;
  messages: Array<{
    role: 'user' | 'assistant' | 'system';
    content: string;
  }>;
}
