import Link from 'next/link';
import { Mascot } from '@/components/Mascot';
import { RippleButton } from '@/components/RippleButton';
import { ArrowRight, BookOpen, Gamepad2, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden p-6">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      
      <main className="max-w-4xl w-full text-center space-y-12 z-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary-foreground text-sm font-semibold border border-primary/20 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            Learn Prepositions with AI
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
            Welcome to <span className="text-primary italic">PrepositionPal</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-body">
            Join our friendly mascot on a magical journey to master prepositions through games, AI quizzes, and fun videos!
          </p>
        </div>

        <div className="flex flex-col items-center gap-8">
          <Mascot size={300} />
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/dashboard">
              <RippleButton size="lg" className="h-16 px-10 text-xl font-headline rounded-2xl shadow-lg hover:shadow-primary/30 transition-all">
                Start Learning
                <ArrowRight className="ml-2 w-6 h-6" />
              </RippleButton>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
          <FeatureCard 
            icon={<Gamepad2 className="w-10 h-10 text-primary" />}
            title="Interactive Games"
            description="Drag and drop our mascot to learn placement prepositions."
          />
          <FeatureCard 
            icon={<Sparkles className="w-10 h-10 text-accent" />}
            title="AI Powered Quizzes"
            description="Personalized quizzes that grow with your learning level."
          />
          <FeatureCard 
            icon={<BookOpen className="w-10 h-10 text-secondary" />}
            title="Video Library"
            description="Watch hand-picked videos that make grammar easy and fun."
          />
        </div>
      </main>
      
      <footer className="mt-20 text-muted-foreground text-sm">
        © {new Date().getFullYear()} PrepositionPal. Warm, cheerful, and ready to learn!
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-8 rounded-3xl bg-white/50 backdrop-blur-sm border-2 border-primary/10 hover:border-primary/30 transition-all hover:scale-105 group text-left space-y-4 shadow-sm">
      <div className="p-3 rounded-2xl bg-white shadow-sm inline-block group-hover:bg-primary/5 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-headline">{title}</h3>
      <p className="text-muted-foreground font-body leading-relaxed">{description}</p>
    </div>
  );
}