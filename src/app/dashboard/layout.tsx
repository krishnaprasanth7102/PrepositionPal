"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Gamepad2, BrainCircuit, Play, HelpCircle, User, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Mascot } from '@/components/Mascot';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/game', label: 'The Lab', icon: Gamepad2 },
  { href: '/dashboard/quiz', label: 'Quests', icon: BrainCircuit },
  { href: '/dashboard/videos', label: 'Guides', icon: Play },
  { href: '/dashboard/help', label: 'Support', icon: HelpCircle },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#FDFCFB]">
      {/* Sidebar Navigation */}
      <aside className="w-80 border-r bg-white hidden lg:flex flex-col p-8 space-y-10 sticky top-0 h-screen overflow-y-auto">
        <Link href="/" className="flex items-center gap-4 px-2">
          <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white font-black text-2xl">P</span>
          </div>
          <span className="text-3xl font-black tracking-tight text-primary">Preposition</span>
        </Link>

        <nav className="flex-1 space-y-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-base",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-xl shadow-primary/10" 
                    : "text-muted-foreground hover:bg-secondary/10 hover:text-secondary"
                )}
              >
                <Icon className="w-6 h-6" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-8 rounded-[2rem] bg-secondary/5 border-2 border-secondary/10 flex flex-col items-center gap-5 text-center relative overflow-hidden">
          <Mascot size={90} className="animate-slow-float" />
          <div className="space-y-1">
            <p className="text-[10px] font-black text-secondary uppercase tracking-[0.3em]">Quest Buddy</p>
            <p className="text-sm font-bold text-muted-foreground italic">"Ready for a peaceful study session?"</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        <header className="h-24 border-b flex items-center justify-between px-12 bg-white/80 backdrop-blur-md sticky top-0 z-30">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60">
            {navItems.find(item => item.href === pathname)?.label || 'Welcome'}
          </h2>
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Global XP</span>
              <div className="flex items-center gap-2 text-lg font-black text-secondary">
                <Sparkles className="w-5 h-5 text-accent" />
                2,450
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center cursor-pointer hover:bg-primary/20 transition-colors">
              <User className="w-6 h-6 text-primary" />
            </div>
          </div>
        </header>

        <div className="p-12 pb-24">
          {children}
        </div>
      </main>
    </div>
  );
}
