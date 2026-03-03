"use client";

import { useEffect, useState, useMemo } from 'react';
import { getStorage } from '@/lib/storage';
import { Entry } from '@/lib/types';
import { AppShell } from '@/components/layout/AppShell';
import { CosmicBackground } from '@/components/3d/CosmicBackground';
import { Card } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { format, parseISO } from 'date-fns';

export default function InsightsPage() {
  const [entries, setEntries] = useState<Entry[]>([]);

  useEffect(() => {
    getStorage().getEntries(100, 0).then(setEntries).catch(console.error);
  }, []);

  const moodData = useMemo(() => {
    const counts: Record<string, number> = { Amazing: 0, Good: 0, Neutral: 0, Tough: 0, Awful: 0 };
    entries.forEach(e => {
      if (counts[e.mood] !== undefined) counts[e.mood]++;
    });
    return Object.keys(counts).map(k => ({ name: k, count: counts[k] }));
  }, [entries]);

  const timelineData = useMemo(() => {
    return [...entries].reverse().map(e => ({
      date: format(parseISO(e.created_at), 'MMM dd'),
      score: e.mood === 'Amazing' ? 5 : e.mood === 'Good' ? 4 : e.mood === 'Neutral' ? 3 : e.mood === 'Tough' ? 2 : 1
    }));
  }, [entries]);

  return (
    <>
      <CosmicBackground />
      <AppShell>
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          <header className="mb-12">
            <h1 className="text-4xl font-light tracking-tight text-foreground mb-2">
              Insights & Analytics
            </h1>
            <p className="text-muted-foreground font-light">
              Visualizing your mental energy across your journey.
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6 bg-white/5 border-white/5 backdrop-blur-sm">
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6">Mood Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={moodData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                    <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    />
                    <Bar dataKey="count" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6 bg-white/5 border-white/5 backdrop-blur-sm">
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6">Energy Timeline</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={timelineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                    <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis domain={[1, 5]} ticks={[1,2,3,4,5]} hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    />
                    <Line type="monotone" dataKey="score" stroke="var(--color-primary)" strokeWidth={3} dot={{ fill: 'var(--color-background)', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6 bg-white/5 border-white/5 backdrop-blur-sm md:col-span-2">
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6">Stats</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-light text-primary">{entries.length}</div>
                  <div className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">Total Entries</div>
                </div>
                <div>
                  <div className="text-3xl font-light text-primary">{entries.filter(e => e.is_stuck).length}</div>
                  <div className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">Stuck Moments</div>
                </div>
                <div>
                  <div className="text-3xl font-light text-primary">
                    {entries.length > 0 ? format(parseISO(entries[0].created_at), 'MMM d') : '-'}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">Last Check-in</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </AppShell>
    </>
  );
}
