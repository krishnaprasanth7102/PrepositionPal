"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Gamepad2, BrainCircuit, Play, HelpCircle, User, Sparkles, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Mascot } from '@/components/Mascot';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/game', label: 'The Lab', icon: Gamepad2 },
  { href: '/dashboard/quiz', label: 'Quests', icon: BrainCircuit },
  { href: '/dashboard/videos', label: 'Guides', icon: Play },
  { href: '/dashboard/help', label: 'Support', icon: HelpCircle },
];

const grammarTips = [
  "Use 'on' for surfaces like tables or walls!",
  "Use 'in' when something is inside a space or box.",
  "Use 'under' for things that are directly below!",
  "Use 'next to' when two things are side by side.",
  "Use 'behind' for hidden objects in the back!",
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const showRandomTip = () => {
    const tip = grammarTips[Math.floor(Math.random() * grammarTips.length)];
    toast({
      title: "Mascot Tip!",
      description: tip,
      className: "bg-primary text-white border-none animate-pop"
    });
  };

  const NavContent = ({ mobile = false }: { mobile?: boolean }) => (
    <nav className={cn("space-y-2", mobile ? "mt-8" : "flex-1")}>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => mobile && setOpen(false)}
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
  );

  return (
    <div className="flex min-h-screen bg-[#FDFCFB]">
      {/* Desktop Sidebar */}
      <aside className="w-80 border-r bg-white hidden lg:flex flex-col p-8 space-y-10 sticky top-0 h-screen overflow-y-auto">
        <Link href="/" className="flex items-center gap-4 px-2">
          <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white font-black text-2xl">P</span>
          </div>
          <span className="text-3xl font-black tracking-tight text-primary">Preposition</span>
        </Link>

        <NavContent />

        <div 
          onClick={showRandomTip}
          className="p-8 rounded-[2rem] bg-secondary/5 border-2 border-secondary/10 flex flex-col items-center gap-5 text-center relative overflow-hidden cursor-pointer hover:bg-secondary/10 transition-colors group"
        >
          <Mascot size={90} className="animate-slow-float group-hover:scale-110 transition-transform" />
          <div className="space-y-1">
            <p className="text-[10px] font-black text-secondary uppercase tracking-[0.3em]">Quest Buddy</p>
            <p className="text-sm font-bold text-muted-foreground italic">"Click me for a secret tip!"</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col w-full min-w-0">
        <header className="h-20 md:h-24 border-b flex items-center justify-between px-6 md:px-12 bg-white/80 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4">
            {/* Mobile Menu Trigger */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-primary hover:bg-primary/10">
                  <Menu className="w-7 h-7" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] p-6 bg-white flex flex-col">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Link href="/" className="flex items-center gap-3 mb-6" onClick={() => setOpen(false)}>
                  <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                    <span className="text-white font-black text-xl">P</span>
                  </div>
                  <span className="text-2xl font-black text-primary">Preposition</span>
                </Link>
                <NavContent mobile />
                <div 
                  onClick={() => { setOpen(false); showRandomTip(); }}
                  className="mt-auto p-6 rounded-3xl bg-secondary/5 border-2 border-secondary/10 flex flex-col items-center gap-4 text-center cursor-pointer active:bg-secondary/20"
                >
                  <Mascot size={70} />
                  <p className="text-xs font-bold text-muted-foreground italic">"Tap me for help!"</p>
                </div>
              </SheetContent>
            </Sheet>

            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary/60 hidden sm:block">
              {navItems.find(item => item.href === pathname)?.label || 'Welcome'}
            </h2>
          </div>

          <div className="flex items-center gap-4 md:gap-8">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Global XP</span>
              <div className="flex items-center gap-2 text-base md:text-lg font-black text-secondary">
                <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-accent animate-pulse" />
                2,450
              </div>
            </div>
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center cursor-pointer hover:bg-primary/20 transition-colors group">
              <User className="w-5 h-5 md:w-6 md:h-6 text-primary group-hover:scale-110 transition-transform" />
            </div>
          </div>
        </header>

        <div className="p-6 md:p-12 pb-24 max-w-full overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}