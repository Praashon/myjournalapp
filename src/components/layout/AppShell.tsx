"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { BookOpen, CalendarHeart, LineChart, Settings, LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react';

const NAV_ITEMS = [
  { href: '/', icon: BookOpen, label: 'Journal' },
  { href: '/archive', icon: CalendarHeart, label: 'Archive' },
  { href: '/insights', icon: LineChart, label: 'Insights' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col md:flex-row relative">
      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-t border-white/5 pb-safe">
        <ul className="flex items-center justify-around p-4">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link href={item.href} className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <item.icon className="w-5 h-5" />
                  <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
                  {isActive && (
                    <motion.div layoutId="mobile-indicator" className="w-1 h-1 rounded-full bg-primary mt-1 absolute bottom-1" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 z-50 bg-black/20 backdrop-blur-3xl border-r border-white/5 py-8 px-4 justify-between transition-all">
        <div>
          <div className="mb-12 px-4 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(20,184,166,0.5)]">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-2xl font-light tracking-widest text-white/90">WritOn</h1>
          </div>
          
          <ul className="space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href} className="relative">
                  <Link 
                    href={item.href} 
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive ? 'text-white font-medium' : 'text-muted-foreground hover:text-white hover:bg-white/5'}`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.div 
                        layoutId="desktop-indicator" 
                        className="absolute inset-0 border border-primary/30 bg-primary/10 rounded-lg -z-10" 
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* User / Sign Out */}
        <button
          onClick={() => signOut()}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-white hover:bg-white/5 transition-all w-full text-left"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Sign out</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 relative min-h-screen pb-24 md:pb-0 z-10 w-full overflow-x-hidden">
        <div className="max-w-4xl mx-auto px-4 py-8 md:px-8 md:py-12 w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
