import { CosmicBackground } from '@/components/3d/CosmicBackground';
import { AppShell } from '@/components/layout/AppShell';
import { RecentEntries } from '@/components/archive/RecentEntries';
import { Button } from '@/components/ui/button';
import { PenLine } from 'lucide-react';
import Link from 'next/link';

const DAILY_PROMPT = "What felt like a mistake today, but might actually be a lesson?";

export default function Home() {
  return (
    <>
      <CosmicBackground />
      <AppShell>
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <header className="mb-12">
            <h2 className="text-sm uppercase tracking-widest text-primary mb-2">Today</h2>
            <h1 className="text-4xl md:text-5xl font-light tracking-tight text-foreground">
              What's on your mind?
            </h1>
          </header>

          {/* Daily Prompt Widget */}
          <div className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md mb-8 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <h3 className="text-lg text-muted-foreground mb-4 font-light">Daily Reflection</h3>
            <p className="text-xl md:text-2xl font-serif italic text-white/90 leading-relaxed mb-8">
              "{DAILY_PROMPT}"
            </p>
            <Link href="/editor/new">
              <Button size="lg" className="rounded-full px-8 shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all">
                <PenLine className="w-4 h-4 mr-2" /> Start Writing
              </Button>
            </Link>
          </div>

          {/* Recent Entries Preview */}
          <div className="mt-8">
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6">Recent Entries</h3>
            <RecentEntries />
          </div>
        </div>
      </AppShell>
    </>
  );
}
