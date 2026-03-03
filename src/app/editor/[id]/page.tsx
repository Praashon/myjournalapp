"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getStorage } from '@/lib/storage';
import { Entry } from '@/lib/types';
import { AppShell } from '@/components/layout/AppShell';
import { CosmicBackground } from '@/components/3d/CosmicBackground';
import { WritOnEditor } from '@/components/editor/WritOnEditor';
import { Loader2 } from 'lucide-react';

export default function EditEntryPage() {
  const params = useParams();
  const id = params.id as string;
  const [entry, setEntry] = useState<Entry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (id) {
      getStorage().getEntry(id)
        .then(data => {
          if (data) setEntry(data);
          else setError(true);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setError(true);
          setLoading(false);
        });
    }
  }, [id]);

  return (
    <>
      <CosmicBackground />
      <AppShell>
        <div className="max-w-3xl mx-auto w-full">
          {loading && (
            <div className="flex justify-center p-24">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          )}
          {error && (
            <div className="text-center p-24 text-destructive">
              Failed to load entry. It may have been deleted.
            </div>
          )}
          {!loading && !error && entry && (
            <WritOnEditor initialEntry={entry} />
          )}
        </div>
      </AppShell>
    </>
  );
}
