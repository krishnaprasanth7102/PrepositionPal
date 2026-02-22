"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Gamepad2, BrainCircuit, Play, HelpCircle, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Mascot } from '@/components/Mascot';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/game', label: 'Play Game', icon: Gamepad2 },
  { href: '/dashboard/quiz', label: 'AI Quiz', icon: BrainCircuit },
  { href: '/dashboard/videos', label: 'Videos', icon: Play },
  { href: '/dashboard/help', label: 'Help', icon: HelpCircle },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r bg-white/50 backdrop-blur-md hidden md:flex flex-col p-6 space-y-8 sticky top-0 h-screen">
        <Link href="/" className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-xl">P</span>
          </div>
          <span className="text-xl font-bold font-headline tracking-tight text-foreground">PrePal</span>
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
                  "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-medium",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:bg-primary/10 hover:text-foreground"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 rounded-3xl bg-primary/5 border border-primary/10 flex flex-col items-center gap-4 text-center">
          <Mascot size={80} />
          <p className="text-xs font-semibold text-primary">Need a pep talk?</p>
          <button className="text-xs underline text-muted-foreground hover:text-foreground">Ask Buddy</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        <header className="h-20 border-b flex items-center justify-between px-8 bg-white/30 backdrop-blur-sm sticky top-0 z-20">
          <h2 className="text-xl font-bold font-headline">
            {navItems.find(item => item.href === pathname)?.label || 'Welcome'}
          </h2>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center hover:bg-secondary/30 transition-colors">
              <User className="w-5 h-5 text-secondary-foreground" />
            </button>
          </div>
        </header>

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}