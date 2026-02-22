import Link from 'next/link';
import { Mascot } from '@/components/Mascot';
import { RippleButton } from '@/components/RippleButton';
import { ArrowRight, Sparkles, Target, Zap, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFCFB]">
      {/* Navigation */}
      <header className="px-10 py-8 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
            <span className="text-white font-black text-2xl">P</span>
          </div>
          <span className="text-3xl font-black tracking-tighter text-primary">Preposition</span>
        </div>
        <Link href="/dashboard">
          <RippleButton variant="ghost" className="font-bold text-lg hover:bg-secondary/10 rounded-xl">Explorer Login</RippleButton>
        </Link>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-10 py-20 flex flex-col lg:flex-row items-center gap-24">
        <div className="flex-1 space-y-12">
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-secondary/10 text-secondary text-sm font-black uppercase tracking-[0.2em]">
            <Sparkles className="w-5 h-5" />
            Discover Nature
          </div>
          <h1 className="text-7xl md:text-8xl font-black leading-[0.95] text-foreground tracking-tight">
            Learn with <br />
            <span className="text-secondary">Preposition</span>.
          </h1>
          <p className="text-2xl text-muted-foreground leading-relaxed max-w-xl font-medium">
            A peaceful and rewarding adventure to master English grammar in a cozy natural setting.
          </p>
          <div className="flex flex-wrap gap-8 pt-6">
            <Link href="/dashboard">
              <RippleButton size="lg" className="h-20 px-16 text-2xl font-black rounded-[2rem] shadow-2xl shadow-primary/10 hover:bg-primary/90">
                Start Questing
                <ArrowRight className="ml-3 w-8 h-8" />
              </RippleButton>
            </Link>
            <RippleButton variant="outline" size="lg" className="h-20 px-16 text-2xl font-black rounded-[2rem] border-4 border-secondary/20 hover:bg-secondary/5 transition-all">
              Watch Guide
            </RippleButton>
          </div>
        </div>

        <div className="flex-1 flex justify-center relative">
          <div className="absolute -inset-24 bg-secondary/5 rounded-full blur-[100px]" />
          <div className="relative z-10 p-12 bg-white rounded-[4rem] shadow-2xl shadow-secondary/5 border-2 border-secondary/5">
            <Mascot size={350} className="animate-slow-float" />
          </div>
        </div>
      </main>

      {/* Features */}
      <section className="bg-white py-32 border-y-2 border-primary/5">
        <div className="max-w-7xl mx-auto w-full px-10 grid grid-cols-1 md:grid-cols-3 gap-20">
          <Feature 
            icon={<Zap className="w-12 h-12 text-orange-500" />}
            title="Cozy Challenges"
            description="Stress-free mini-quests designed for focused, gentle reinforcement."
          />
          <Feature 
            icon={<Target className="w-12 h-12 text-secondary" />}
            title="The Lab"
            description="Experiment with placement in a serene environment and get instant feedback."
          />
          <Feature 
            icon={<ShieldCheck className="w-12 h-12 text-accent" />}
            title="Collect Badges"
            description="Earn unique nature-themed honor badges as your grammar skills grow."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-10 max-w-7xl mx-auto w-full text-center border-t border-primary/5">
        <p className="text-muted-foreground font-black uppercase tracking-[0.4em] text-sm">
          © {new Date().getFullYear()} Preposition • Built for Future Explorers
        </p>
      </footer>
    </div>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="space-y-8 flex flex-col items-center text-center group">
      <div className="p-8 bg-background rounded-[2.5rem] transition-all duration-300 group-hover:bg-secondary/10 shadow-sm">
        {icon}
      </div>
      <div className="space-y-4">
        <h3 className="text-3xl font-black text-foreground tracking-tight">{title}</h3>
        <p className="text-xl text-muted-foreground font-medium leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
