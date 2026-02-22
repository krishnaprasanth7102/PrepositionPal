
"use client"

import React, { useState } from 'react';
import { generateQuiz, GenerateQuizOutput } from '@/ai/flows/generate-quiz-flow';
import { provideQuizFeedback, QuizFeedbackOutput } from '@/ai/flows/provide-quiz-feedback';
import { generateMotivationalMessage } from '@/ai/flows/generate-motivational-message';
import { RippleButton } from '@/components/RippleButton';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Mascot } from '@/components/Mascot';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Loader2, CheckCircle2, XCircle, Sparkles, Brain, Swords, ShieldCheck } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function QuizPage() {
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<GenerateQuizOutput | null>(null);
  const [currentStep, setCurrentStep] = useState<'start' | 'playing' | 'results'>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<QuizFeedbackOutput | null>(null);
  const [motivationalMessage, setMotivationalMessage] = useState<string>('');

  const startQuiz = async () => {
    setLoading(true);
    try {
      const questions = await generateQuiz({ classLevel: 'Intermediate' });
      setQuiz(questions);
      setCurrentStep('playing');
      setCurrentQuestionIndex(0);
      setUserAnswers([]);
    } catch (error) {
      toast({ title: "Portal Busy", description: "The monster world is sleeping. Try again!", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const nextQuestion = async () => {
    if (currentQuestionIndex < (quiz?.length || 0) - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    setLoading(true);
    try {
      if (!quiz) return;
      
      const quizResult = await provideQuizFeedback({
        quizTitle: 'Preposition Practice',
        questions: quiz.map(q => q.question),
        correctAnswers: quiz.map(q => q.correctAnswer),
        userAnswers,
        classLevel: 'Intermediate'
      });
      
      const score = (userAnswers.filter((ans, i) => ans === quiz[i].correctAnswer).length / quiz.length) * 100;
      
      const messageResult = await generateMotivationalMessage({
        studentName: 'Hero',
        quizScore: score,
        quizTotalQuestions: quiz.length,
        quizTopic: 'Prepositions'
      });

      setFeedback(quizResult);
      setMotivationalMessage(messageResult.message);
      setCurrentStep('results');
    } catch (error) {
      toast({ title: "Battle Log Error", description: "Something went wrong in the arena!", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (currentStep === 'start') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-10 animate-in fade-in zoom-in duration-500 max-w-2xl mx-auto">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl animate-pulse" />
          <Mascot size={320} className="relative z-10" />
        </div>
        <div className="space-y-4">
          <h1 className="text-5xl font-black font-headline tracking-tighter text-foreground">Prepare for Battle!</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Buddy has prepared <span className="text-primary font-black underline decoration-4 underline-offset-4">5 Challenge Questions</span> to test your preposition power!
          </p>
        </div>
        <RippleButton size="lg" onClick={startQuiz} disabled={loading} className="h-20 px-16 text-2xl font-black rounded-3xl shadow-2xl transition-all hover:scale-110 active:scale-95 bg-primary hover:bg-primary/90">
          {loading ? (
            <span className="flex items-center gap-4">
              <Loader2 className="animate-spin w-8 h-8" />
              Loading Arena...
            </span>
          ) : (
            <span className="flex items-center gap-4">
              <Swords className="w-8 h-8" />
              Enter the Arena
            </span>
          )}
        </RippleButton>
      </div>
    );
  }

  if (currentStep === 'playing' && quiz) {
    const q = quiz[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / quiz.length) * 100;

    return (
      <div className="max-w-3xl mx-auto space-y-10 animate-in slide-in-from-right-10 duration-500">
        <div className="space-y-4">
          <div className="flex justify-between items-end">
             <div className="space-y-1">
               <span className="text-xs font-black text-primary uppercase tracking-[0.2em]">Current Round</span>
               <h3 className="text-2xl font-black font-headline">Question {currentQuestionIndex + 1} of {quiz.length}</h3>
             </div>
             <span className="text-sm font-bold text-muted-foreground bg-white px-3 py-1 rounded-full shadow-sm">{Math.round(progress)}% Progress</span>
          </div>
          <Progress value={progress} className="h-4 rounded-full border-2 border-white shadow-inner bg-primary/10" />
        </div>

        <Card className="rounded-[3rem] border-8 border-white shadow-2xl overflow-hidden bg-white/90 backdrop-blur-md">
          <CardHeader className="bg-primary/5 border-b-2 border-primary/10 p-12 text-center">
            <CardTitle className="text-3xl font-headline leading-tight font-black text-foreground">{q.question}</CardTitle>
          </CardHeader>
          <CardContent className="p-12">
            <RadioGroup onValueChange={handleAnswer} value={userAnswers[currentQuestionIndex]}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {q.options.map((option, idx) => (
                  <Label
                    key={idx}
                    className={`flex items-center gap-5 p-7 rounded-[2rem] border-4 transition-all cursor-pointer group ${
                      userAnswers[currentQuestionIndex] === option 
                        ? 'bg-primary/20 border-primary scale-105 shadow-lg' 
                        : 'bg-white border-transparent hover:border-primary/30 hover:bg-primary/5'
                    }`}
                  >
                    <RadioGroupItem value={option} className="border-2 w-7 h-7" />
                    <span className="text-xl font-bold font-headline">{option}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
          <CardFooter className="p-12 pt-0 flex justify-center">
            <RippleButton 
              className="w-full h-20 text-2xl font-black rounded-3xl shadow-xl hover:scale-105 transition-transform" 
              disabled={!userAnswers[currentQuestionIndex]} 
              onClick={nextQuestion}
            >
              {currentQuestionIndex === quiz.length - 1 ? 'Finish Challenge!' : 'Next Move ➜'}
            </RippleButton>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (currentStep === 'results' && feedback) {
    const correctCount = feedback.individualFeedback.filter(f => f.isCorrect).length;

    return (
      <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in zoom-in duration-700 pb-20">
        <div className="text-center space-y-8">
          <div className="relative inline-block">
             <div className="absolute -inset-4 bg-primary/20 rounded-full blur-2xl animate-pulse" />
             <div className="relative inline-flex flex-col items-center justify-center p-12 bg-white rounded-[3rem] shadow-2xl border-8 border-primary group hover:rotate-2 transition-transform">
                <span className="text-sm font-black text-muted-foreground uppercase tracking-widest mb-2">Battle Score</span>
                <span className="text-8xl font-black text-primary leading-none">{correctCount}/{quiz?.length}</span>
             </div>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-6xl font-black font-headline tracking-tighter">Mission Accomplished!</h1>
            <Card className="max-w-2xl mx-auto rounded-[2.5rem] border-4 border-white shadow-xl bg-primary/5 p-8 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <ShieldCheck className="w-24 h-24" />
               </div>
               <p className="text-xl text-foreground font-medium italic leading-relaxed relative z-10">
                 "{motivationalMessage}"
               </p>
            </Card>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center gap-4 px-4">
            <div className="p-3 bg-primary rounded-2xl shadow-lg">
              <Brain className="text-white w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black font-headline">Review Your Moves</h3>
          </div>
          
          <div className="grid gap-8">
            {feedback.individualFeedback.map((item, idx) => (
              <Card key={idx} className={`rounded-[2.5rem] border-4 transition-all hover:scale-[1.01] ${item.isCorrect ? 'border-secondary/40 bg-secondary/5' : 'border-destructive/40 bg-destructive/5'}`}>
                <CardContent className="p-10 space-y-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
                    <div className="space-y-4 flex-1">
                      <p className="font-black text-2xl font-headline leading-tight">{item.question}</p>
                      <div className="flex flex-wrap gap-4 items-center">
                        <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-white shadow-sm border-2">
                          <span className="text-xs font-black uppercase text-muted-foreground">Your Pick:</span>
                          <span className="font-bold text-lg">{item.userAnswer}</span>
                        </div>
                        {!item.isCorrect && (
                          <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-secondary/20 border-2 border-secondary/30">
                            <span className="text-xs font-black uppercase text-secondary">Correct:</span>
                            <span className="font-black text-lg text-secondary-foreground">{item.correctAnswer}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className={`p-4 rounded-[1.5rem] shadow-lg self-center md:self-start ${item.isCorrect ? 'bg-secondary' : 'bg-destructive'}`}>
                      {item.isCorrect ? (
                        <CheckCircle2 className="text-white w-12 h-12" />
                      ) : (
                        <XCircle className="text-white w-12 h-12" />
                      )}
                    </div>
                  </div>
                  <div className="p-8 bg-white/80 rounded-[2rem] text-lg leading-relaxed border-2 border-white shadow-inner flex gap-4">
                    <div className="w-12 h-12 shrink-0 bg-primary/10 rounded-xl flex items-center justify-center">
                       <Sparkles className="text-primary w-6 h-6" />
                    </div>
                    <div>
                      <span className="font-black text-primary text-sm uppercase block mb-1">Monster Tip:</span>
                      <p className="font-medium text-foreground/80">{item.explanation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-6 pt-10">
          <RippleButton size="lg" variant="outline" onClick={() => setCurrentStep('start')} className="rounded-3xl px-12 h-20 font-black text-xl border-4 hover:bg-white shadow-xl">
            Replay Mission
          </RippleButton>
          <RippleButton size="lg" onClick={() => window.location.href = '/dashboard'} className="rounded-3xl px-12 h-20 font-black text-xl shadow-2xl bg-primary hover:bg-primary/90">
            Quest Map
          </RippleButton>
        </div>
      </div>
    );
  }

  return null;
}
