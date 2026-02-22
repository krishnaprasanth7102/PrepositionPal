import Link from 'next/link';
import { Mascot } from '@/components/Mascot';
import { RippleButton } from '@/components/RippleButton';
import { ArrowRight, Sparkles, Target, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#fcfcfd]">
      <header className="px-8 py-6 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 rotate-3">
            <span className="text-white font-black text-2xl">P</span>
          </div>
          <span className="text-2xl font-black tracking-tight">Preposition</span>
        </div>
        <Link href="/dashboard">
          <RippleButton variant="ghost" className="font-bold text-lg">Log In</RippleButton>
        </Link>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-8 py-16 flex flex-col lg:flex-row items-center gap-20">
        <div className="flex-1 space-y-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-black uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            Start Your Adventure
          </div>
          <h1 className="text-6xl md:text-7xl font-black leading-[1.1] text-foreground">
            Master Grammar <br />
            <span className="text-primary italic">Through Play</span>.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
            Join the ultimate quest to conquer prepositions! Level up your English skills with interactive labs, expert challenges, and daily quests.
          </p>
          <div className="flex flex-wrap gap-6 pt-4">
            <Link href="/dashboard">
              <RippleButton size="lg" className="h-16 px-12 text-xl font-black rounded-2xl shadow-xl shadow-primary/20">
                Play Now
                <ArrowRight className="ml-2 w-6 h-6" />
              </RippleButton>
            </Link>
            <RippleButton variant="outline" size="lg" className="h-16 px-12 text-xl font-black rounded-2xl border-2 hover:bg-white transition-all">
              Tutorials
            </RippleButton>
          </div>
        </div>

        <div className="flex-1 flex justify-center relative">
          <div className="absolute -inset-20 bg-primary/5 rounded-full blur-[100px] animate-pulse" />
          <div className="relative z-10 p-8 bg-white rounded-[3rem] shadow-2xl shadow-primary/10 border-4 border-primary/5 rotate-2">
            <Mascot size={320} className="animate-float" />
          </div>
        </div>
      </main>

      <section className="bg-white py-24 border-y-2 border-primary/5">
        <div className="max-w-7xl mx-auto w-full px-8 grid grid-cols-1 md:grid-cols-3 gap-16">
          <Feature 
            icon={<Zap className="w-10 h-10 text-primary" />}
            title="Fast Quests"
            description="Quick 5-minute challenges that help you learn grammar at your own pace."
          />
          <Feature 
            icon={<Target className="w-10 h-10 text-secondary" />}
            title="Skill Labs"
            description="Practice placement in 3D-style interactive labs with immediate results."
          />
          <Feature 
            icon={<Sparkles className="w-10 h-10 text-accent" />}
            title="Collect XP"
            description="Earn points, unlock cool badges, and track your climb to the top!"
          />
        </div>
      </section>

      <footer className="py-16 px-8 max-w-7xl mx-auto w-full text-center text-muted-foreground font-bold uppercase tracking-widest text-xs">
        © {new Date().getFullYear()} Preposition. The Adventure of Learning.
      </footer>
    </div>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="space-y-6 flex flex-col items-center text-center group">
      <div className="p-6 bg-primary/5 rounded-[2rem] transition-all group-hover:bg-primary/10 group-hover:scale-110">
        {icon}
      </div>
      <h3 className="text-2xl font-black text-foreground">{title}</h3>
      <p className="text-muted-foreground font-medium leading-relaxed">{description}</p>
    </div>
  );
}