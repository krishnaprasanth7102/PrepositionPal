
import Link from 'next/link';
import { Mascot } from '@/components/Mascot';
import { RippleButton } from '@/components/RippleButton';
import { ArrowRight, Sparkles, Target, Zap, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFCFB]">
      {/* Navigation */}
      <header className="px-6 md:px-10 py-6 md:py-8 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-xl md:rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
            <span className="text-white font-black text-xl md:text-2xl">P</span>
          </div>
          <span className="text-2xl md:text-3xl font-black tracking-tighter text-primary">Preposition</span>
        </div>
        <Link href="/dashboard">
          <RippleButton variant="ghost" className="font-bold text-sm md:text-lg hover:bg-secondary/10 rounded-xl">Explorer Login</RippleButton>
        </Link>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-10 py-10 md:py-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        <div className="flex-1 space-y-8 md:space-y-12 text-center lg:text-left">
          <div className="inline-flex items-center gap-3 px-5 md:px-6 py-2 md:py-2.5 rounded-full bg-secondary/10 text-secondary text-xs md:text-sm font-black uppercase tracking-[0.2em] mx-auto lg:mx-0">
            <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
            Discover Nature
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] text-foreground tracking-tight">
            Learn with <br />
            <span className="text-secondary">Preposition</span>.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-xl font-medium mx-auto lg:mx-0">
            A peaceful and rewarding adventure to master English grammar in a cozy natural setting.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 md:gap-8 pt-6">
            <Link href="/dashboard" className="w-full sm:w-auto">
              <RippleButton size="lg" className="w-full h-16 md:h-20 px-8 md:px-16 text-xl md:text-2xl font-black rounded-[1.5rem] md:rounded-[2rem] shadow-2xl shadow-primary/10 hover:bg-primary/90">
                Start Questing
                <ArrowRight className="ml-3 w-6 h-6 md:w-8 md:h-8" />
              </RippleButton>
            </Link>
            <RippleButton variant="outline" size="lg" className="w-full sm:w-auto h-16 md:h-20 px-8 md:px-16 text-xl md:text-2xl font-black rounded-[1.5rem] md:rounded-[2rem] border-4 border-secondary/20 hover:bg-secondary/5 transition-all">
              Watch Guide
            </RippleButton>
          </div>
        </div>

        <div className="flex-1 flex justify-center relative w-full mt-10 lg:mt-0">
          <div className="absolute -inset-10 md:-inset-24 bg-secondary/5 rounded-full blur-[60px] md:blur-[100px]" />
          <div className="relative z-10 p-8 md:p-12 bg-white rounded-[3rem] md:rounded-[4rem] shadow-2xl shadow-secondary/5 border-2 border-secondary/5 w-full max-w-[300px] md:max-w-[450px]">
            <Mascot size={350} className="animate-slow-float w-full h-auto max-w-[200px] md:max-w-[350px]" />
          </div>
        </div>
      </main>

      {/* Features */}
      <section className="bg-white py-20 md:py-32 border-y-2 border-primary/5">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20">
          <Feature 
            icon={<Zap className="w-10 h-10 md:w-12 md:h-12 text-orange-500" />}
            title="Cozy Challenges"
            description="Stress-free mini-quests designed for focused, gentle reinforcement."
          />
          <Feature 
            icon={<Target className="w-10 h-10 md:w-12 md:h-12 text-secondary" />}
            title="The Lab"
            description="Experiment with placement in a serene environment and get instant feedback."
          />
          <Feature 
            icon={<ShieldCheck className="w-10 h-10 md:w-12 md:h-12 text-accent" />}
            title="Collect Badges"
            description="Earn unique nature-themed honor badges as your grammar skills grow."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-20 px-6 md:px-10 max-w-7xl mx-auto w-full text-center border-t border-primary/5">
        <p className="text-muted-foreground font-black uppercase tracking-[0.4em] text-[10px] md:text-sm">
          © {new Date().getFullYear()} Preposition • Built for Future Explorers
        </p>
      </footer>
    </div>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="space-y-6 md:space-y-8 flex flex-col items-center text-center group">
      <div className="p-6 md:p-8 bg-background rounded-[2rem] md:rounded-[2.5rem] transition-all duration-300 group-hover:bg-secondary/10 shadow-sm">
        {icon}
      </div>
      <div className="space-y-2 md:space-y-4">
        <h3 className="text-2xl md:text-3xl font-black text-foreground tracking-tight">{title}</h3>
        <p className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
