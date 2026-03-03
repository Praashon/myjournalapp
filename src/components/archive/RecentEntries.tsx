"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getStorage } from '@/lib/storage';
import { Entry } from '@/lib/types';
import { format } from 'date-fns';
import { ArrowRight, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';

export function RecentEntries() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const { storageMode } = useStore();

  useEffect(() => {
    if (storageMode) {
      getStorage().getEntries(3, 0).then(setEntries).catch(console.error);
    }
  }, [storageMode]);

  if (entries.length === 0) {
    return (
      <div className="p-6 rounded-xl bg-black/20 border border-white/5 backdrop-blur-sm text-center text-muted-foreground py-12">
        Your entries will appear here. Start your first journal entry!
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {entries.map(entry => (
        <Link key={entry.id} href={`/editor/${entry.id}`}>
          <div className="p-5 md:p-6 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-primary/30 transition-all group flex items-start justify-between">
            <div className="space-y-2">
              <h4 className="font-medium text-lg leading-none tracking-wide text-white/90">
                {format(new Date(entry.created_at), 'EEEE, MMMM do, yyyy')}
              </h4>
              <p className="text-sm text-muted-foreground line-clamp-2">
                Mood: {entry.mood} {entry.mood_reason ? `- ${entry.mood_reason}` : ''}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors transform group-hover:translate-x-1" />
          </div>
        </Link>
      ))}
      <div className="flex justify-end mt-2">
        <Link href="/archive">
          <Button variant="ghost" className="text-muted-foreground hover:text-primary">
            View All <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
