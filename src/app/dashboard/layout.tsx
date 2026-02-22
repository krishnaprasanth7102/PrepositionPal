"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Gamepad2, BrainCircuit, Play, HelpCircle, User, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Mascot } from '@/components/Mascot';

const navItems = [
  { href: '/dashboard', label: 'Home Base', icon: LayoutDashboard },
  { href: '/dashboard/game', label: 'Practice Lab', icon: Gamepad2 },
  { href: '/dashboard/quiz', label: 'Quests', icon: BrainCircuit },
  { href: '/dashboard/videos', label: 'Tutorials', icon: Play },
  { href: '/dashboard/help', label: 'Support', icon: HelpCircle },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      {/* Sidebar Navigation */}
      <aside className="w-72 border-r bg-white hidden md:flex flex-col p-6 space-y-8 sticky top-0 h-screen">
        <Link href="/" className="flex items-center gap-3 px-2 py-1">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 rotate-3">
            <span className="text-white font-black text-2xl">P</span>
          </div>
          <span className="text-2xl font-black tracking-tight text-foreground">Preposition</span>
        </Link>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold text-sm",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/10 translate-x-1" 
                    : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 flex flex-col items-center gap-4 text-center">
          <Mascot size={80} className="animate-float" />
          <div className="space-y-1">
            <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Quest Buddy</p>
            <p className="text-xs font-bold leading-relaxed">"You're doing great! Ready for another quest?"</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        <header className="h-20 border-b flex items-center justify-between px-10 bg-white sticky top-0 z-20">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">
            {navItems.find(item => item.href === pathname)?.label || 'Welcome'}
          </h2>
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">XP Points</span>
              <div className="flex items-center gap-1.5 text-sm font-black text-primary">
                <Sparkles className="w-4 h-4 text-accent" />
                2,450
              </div>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-secondary/10 border-2 border-secondary/20 flex items-center justify-center">
              <User className="w-5 h-5 text-secondary" />
            </div>
          </div>
        </header>

        <div className="p-10">
          {children}
        </div>
      </main>
    </div>
  );
}