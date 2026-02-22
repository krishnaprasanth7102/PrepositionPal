
import Link from 'next/link';
import { Mascot } from '@/components/Mascot';
import { RippleButton } from '@/components/RippleButton';
import { ArrowRight, GraduationCap, BookOpen, Brain } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="px-6 py-4 border-b flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-white font-bold">P</span>
          </div>
          <span className="text-xl font-bold tracking-tight">Preposition Academy</span>
        </div>
        <Link href="/dashboard">
          <RippleButton variant="ghost" className="font-semibold">Sign In</RippleButton>
        </Link>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-20 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            Adaptive Learning Platform
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Master English Prepositions with <span className="text-primary">Precision</span>.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Our scholarly approach combines interactive labs, adaptive assessments, and curated media to help you master grammar in a structured, professional environment.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/dashboard">
              <RippleButton size="lg" className="h-14 px-10 text-lg font-semibold rounded-lg shadow-lg">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </RippleButton>
            </Link>
            <RippleButton variant="outline" size="lg" className="h-14 px-10 text-lg font-semibold rounded-lg">
              View Curriculum
            </RippleButton>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="relative">
            <div className="absolute -inset-10 bg-primary/5 rounded-full blur-3xl" />
            <Mascot size={350} />
          </div>
        </div>
      </main>

      <section className="bg-secondary/30 py-20 border-t border-b">
        <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <Feature 
            icon={<Brain className="w-8 h-8 text-primary" />}
            title="Adaptive Learning"
            description="Our AI adjusts difficulty based on your performance, ensuring you're always challenged but never overwhelmed."
          />
          <Feature 
            icon={<BookOpen className="w-8 h-8 text-primary" />}
            title="Interactive Labs"
            description="Practice preposition placement in real-time environments with immediate visual feedback."
          />
          <Feature 
            icon={<GraduationCap className="w-8 h-8 text-primary" />}
            title="Track Progress"
            description="Detailed analytics and milestone tracking help you visualize your path to fluency."
          />
        </div>
      </section>

      <footer className="py-12 px-6 max-w-7xl mx-auto w-full text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} Preposition Academy. Structured learning for the modern student.
      </footer>
    </div>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="space-y-4">
      <div className="p-3 bg-white rounded-xl shadow-sm border inline-block">
        {icon}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
