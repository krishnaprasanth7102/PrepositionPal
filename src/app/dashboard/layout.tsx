"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Gamepad2, BrainCircuit, Play, HelpCircle, User, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Mascot } from '@/components/Mascot';
import { toast } from '@/hooks/use-toast';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/game', label: 'Play Game', icon: Gamepad2 },
  { href: '/dashboard/quiz', label: 'AI Quiz', icon: BrainCircuit },
  { href: '/dashboard/videos', label: 'Videos', icon: Play },
  { href: '/dashboard/help', label: 'Help', icon: HelpCircle },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const handleBuddyTalk = () => {
    const messages = [
      "You're doing great! Keep it up!",
      "I believe in you, superstar!",
      "Learning prepositions is fun with you!",
      "Don't give up, you're getting better every day!",
      "Ready for another challenge? Let's go!"
    ];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    toast({
      title: "Buddy says:",
      description: randomMsg,
      className: "bg-primary text-primary-foreground border-none rounded-2xl shadow-xl",
    });
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r bg-white/50 backdrop-blur-md hidden md:flex flex-col p-6 space-y-8 sticky top-0 h-screen">
        <Link href="/" className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg animate-bounce">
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
                    ? "bg-primary text-primary-foreground shadow-md scale-105" 
                    : "text-muted-foreground hover:bg-primary/10 hover:text-foreground"
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 rounded-[2rem] bg-primary/5 border border-primary/10 flex flex-col items-center gap-4 text-center group transition-all hover:bg-primary/10">
          <Mascot size={100} />
          <div className="space-y-1">
            <p className="text-xs font-black text-primary uppercase tracking-widest">Need a pep talk?</p>
            <button 
              onClick={handleBuddyTalk}
              className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 justify-center w-full"
            >
              <Sparkles className="w-3 h-3" />
              Ask Buddy
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        <header className="h-20 border-b flex items-center justify-between px-8 bg-white/30 backdrop-blur-sm sticky top-0 z-20">
          <h2 className="text-2xl font-black font-headline tracking-tight text-foreground">
            {navItems.find(item => item.href === pathname)?.label || 'Welcome Back!'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Learner Level</span>
              <span className="text-sm font-black text-primary">Pre-Hero</span>
            </div>
            <button className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center hover:bg-secondary/30 transition-all hover:rotate-6 shadow-sm">
              <User className="w-6 h-6 text-secondary-foreground" />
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
