"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { BookOpen, CalendarHeart, LineChart, Settings, Plus, Command } from 'lucide-react';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  const commands = [
    { name: 'New Entry', icon: Plus, action: () => runCommand(() => router.push('/editor/new')) },
    { name: 'Go to Journal', icon: BookOpen, action: () => runCommand(() => router.push('/')) },
    { name: 'Go to Archive', icon: CalendarHeart, action: () => runCommand(() => router.push('/archive')) },
    { name: 'Go to Insights', icon: LineChart, action: () => runCommand(() => router.push('/insights')) },
    { name: 'Go to Settings', icon: Settings, action: () => runCommand(() => router.push('/settings')) },
  ];

  const filtered = commands.filter(cmd => cmd.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-primary text-primary-foreground rounded-full shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:scale-110 transition-transform md:hidden"
      >
        <Command className="w-5 h-5" />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden bg-card/90 backdrop-blur-2xl border-white/10 shadow-2xl">
          <Input 
            autoFocus
            className="border-0 border-b border-white/10 rounded-none h-14 px-6 bg-transparent text-lg focus-visible:ring-0 focus-visible:ring-offset-0" 
            placeholder="Type a command or search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="max-h-[300px] overflow-y-auto p-2">
            {filtered.length === 0 && (
              <p className="p-4 text-center text-sm text-muted-foreground">No results found.</p>
            )}
            {filtered.map((cmd) => (
              <button
                key={cmd.name}
                onClick={cmd.action}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm hover:bg-white/10 hover:text-white text-muted-foreground transition-colors group text-left"
              >
                <cmd.icon className="w-4 h-4 group-hover:text-primary transition-colors" />
                {cmd.name}
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
