
"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Gamepad2, BrainCircuit, Play, HelpCircle, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Mascot } from '@/components/Mascot';
import { toast } from '@/hooks/use-toast';

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/game', label: 'Practice Lab', icon: Gamepad2 },
  { href: '/dashboard/quiz', label: 'Assessments', icon: BrainCircuit },
  { href: '/dashboard/videos', label: 'Media Library', icon: Play },
  { href: '/dashboard/help', label: 'Support', icon: HelpCircle },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#fcfcfd]">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r bg-white hidden md:flex flex-col p-4 space-y-6 sticky top-0 h-screen">
        <Link href="/" className="flex items-center gap-3 px-4 py-2 border-b">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">PrePal Academy</span>
        </Link>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm font-medium",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 rounded-xl bg-secondary/50 border flex flex-col items-center gap-3 text-center">
          <Mascot size={60} />
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Learning Assistant</p>
            <p className="text-xs font-semibold">"Ready to learn something new today?"</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b flex items-center justify-between px-8 bg-white sticky top-0 z-20">
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
            {navItems.find(item => item.href === pathname)?.label || 'Welcome'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Achievement Level</span>
              <span className="text-xs font-bold text-primary">Explorer</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-secondary border flex items-center justify-center">
              <User className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </header>

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
