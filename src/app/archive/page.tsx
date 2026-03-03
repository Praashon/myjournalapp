"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getStorage } from '@/lib/storage';
import { Entry } from '@/lib/types';
import { format } from 'date-fns';
import { AppShell } from '@/components/layout/AppShell';
import { CosmicBackground } from '@/components/3d/CosmicBackground';
import { Input } from '@/components/ui/input';
import { Search, Loader2 } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function ArchivePage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { storageMode } = useStore();

  useEffect(() => {
    if (storageMode) {
      getStorage().getEntries(100, 0).then((data) => {
        setEntries(data);
        setLoading(false);
      }).catch(console.error);
    }
  }, [storageMode]);

  const filteredEntries = entries.filter((e) => {
    const q = search.toLowerCase();
    return (
      e.day_in_life.toLowerCase().includes(q) ||
      e.reflections.toLowerCase().includes(q) ||
      e.mood.toLowerCase().includes(q) ||
      e.mood_reason.toLowerCase().includes(q)
    );
  });

  return (
    <>
      <CosmicBackground />
      <AppShell>
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          <header className="mb-12">
            <h1 className="text-4xl font-light tracking-tight text-foreground mb-6">
              Archive
            </h1>
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search past entries..."
                className="pl-9 bg-black/20 border-white/10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </header>

          {loading ? (
            <div className="flex justify-center p-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredEntries.map(entry => (
                <Link key={entry.id} href={`/editor/${entry.id}`}>
                  <div className="p-6 h-full rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:border-primary/50 transition-all group flex flex-col justify-between">
                    <div>
                      <h4 className="font-medium text-lg text-white/90 mb-2">
                        {format(new Date(entry.created_at), 'MMMM do, yyyy')}
                      </h4>
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                        {entry.day_in_life.replace(/<[^>]+>/g, '') /* strip html */ || 'No summary'}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">
                        {entry.mood}
                      </span>
                      {entry.is_stuck && (
                        <span className="text-xs px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-500 border border-yellow-500/30">
                          Stuck
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
              
              {filteredEntries.length === 0 && (
                <div className="col-span-full p-12 text-center text-muted-foreground border border-white/5 rounded-2xl bg-black/20">
                  No entries found matching "{search}"
                </div>
              )}
            </div>
          )}
        </div>
      </AppShell>
    </>
  );
}
