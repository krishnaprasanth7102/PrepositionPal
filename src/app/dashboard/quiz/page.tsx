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
import { Loader2, CheckCircle2, XCircle, Sparkles, Brain } from 'lucide-react';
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
      toast({ title: "Error generating quiz", description: "Try again in a moment!", variant: "destructive" });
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
        studentName: 'Learner',
        quizScore: score,
        quizTotalQuestions: quiz.length,
        quizTopic: 'Prepositions'
      });

      setFeedback(quizResult);
      setMotivationalMessage(messageResult.message);
      setCurrentStep('results');
    } catch (error) {
      toast({ title: "Error analyzing results", description: "Something went wrong!", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (currentStep === 'start') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in duration-500">
        <Mascot size={250} />
        <div className="space-y-4">
          <h1 className="text-4xl font-black font-headline tracking-tight">Ready for a Brain Boost?</h1>
          <p className="text-xl text-muted-foreground max-w-md mx-auto leading-relaxed">
            Buddy the AI is thinking of <span className="text-primary font-bold">5 special questions</span> just for your level!
          </p>
        </div>
        <RippleButton size="lg" onClick={startQuiz} disabled={loading} className="h-16 px-12 text-xl rounded-2xl shadow-xl transition-all hover:scale-105">
          {loading ? (
            <span className="flex items-center gap-3">
              <Loader2 className="animate-spin w-6 h-6" />
              Thinking...
            </span>
          ) : (
            <span className="flex items-center gap-3">
              <Brain className="w-6 h-6" />
              Generate My Quiz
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
      <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-right-8 duration-500">
        <div className="space-y-4">
          <div className="flex justify-between text-sm font-bold uppercase tracking-wider text-primary">
            <span>Question {currentQuestionIndex + 1} of {quiz.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-3 rounded-full" />
        </div>

        <Card className="rounded-[2.5rem] border-none shadow-2xl overflow-hidden bg-white/80">
          <CardHeader className="bg-primary/10 border-b border-primary/20 pb-8 p-10">
            <CardTitle className="text-2xl font-headline leading-relaxed text-center">{q.question}</CardTitle>
          </CardHeader>
          <CardContent className="pt-8 p-10">
            <RadioGroup onValueChange={handleAnswer} value={userAnswers[currentQuestionIndex]}>
              <div className="space-y-4">
                {q.options.map((option, idx) => (
                  <Label
                    key={idx}
                    className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                      userAnswers[currentQuestionIndex] === option 
                        ? 'bg-primary/10 border-primary shadow-sm' 
                        : 'hover:bg-muted border-transparent'
                    }`}
                  >
                    <RadioGroupItem value={option} className="border-2 w-6 h-6" />
                    <span className="text-lg font-medium">{option}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
          <CardFooter className="p-10 pt-0">
            <RippleButton 
              className="w-full h-16 text-xl font-headline rounded-2xl shadow-lg" 
              disabled={!userAnswers[currentQuestionIndex]} 
              onClick={nextQuestion}
            >
              {currentQuestionIndex === quiz.length - 1 ? 'Finish Quiz!' : 'Next Question ➜'}
            </RippleButton>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (currentStep === 'results' && feedback) {
    const correctCount = feedback.individualFeedback.filter(f => f.isCorrect).length;

    return (
      <div className="max-w-3xl mx-auto space-y-10 animate-in fade-in zoom-in duration-700">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center p-8 bg-white rounded-full shadow-2xl border-4 border-primary animate-bounce">
             <span className="text-6xl font-black text-primary">{correctCount}/{quiz?.length}</span>
          </div>
          <h1 className="text-5xl font-black font-headline tracking-tight">Great Effort!</h1>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <p className="relative text-xl text-muted-foreground bg-white p-8 rounded-[2.5rem] italic shadow-sm leading-relaxed border border-primary/10">
              "{motivationalMessage}"
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold font-headline flex items-center gap-2 px-2">
            <Sparkles className="text-primary" />
            Buddy's Notes
          </h3>
          {feedback.individualFeedback.map((item, idx) => (
            <Card key={idx} className={`rounded-[2rem] border-2 transition-all ${item.isCorrect ? 'border-secondary/30 bg-secondary/5' : 'border-destructive/30 bg-destructive/5'}`}>
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start justify-between gap-6">
                  <div className="space-y-2">
                    <p className="font-bold text-xl font-headline leading-tight">{item.question}</p>
                    <div className="flex gap-4 items-center mt-2">
                      <p className="text-sm px-3 py-1 rounded-full bg-white/50 border">
                        <span className="font-bold">You said:</span> {item.userAnswer}
                      </p>
                      {!item.isCorrect && (
                        <p className="text-sm px-3 py-1 rounded-full bg-secondary/20 border-secondary/30 font-bold text-secondary">
                          <span className="text-muted-foreground font-normal">Correct:</span> {item.correctAnswer}
                        </p>
                      )}
                    </div>
                  </div>
                  {item.isCorrect ? (
                    <div className="p-2 bg-secondary/20 rounded-full">
                      <CheckCircle2 className="text-secondary w-10 h-10 shrink-0" />
                    </div>
                  ) : (
                    <div className="p-2 bg-destructive/20 rounded-full">
                      <XCircle className="text-destructive w-10 h-10 shrink-0" />
                    </div>
                  )}
                </div>
                <div className="p-6 bg-white/70 rounded-2xl text-base leading-relaxed border border-white shadow-inner">
                  <span className="font-bold text-primary mr-2 italic">Buddy says:</span>
                  {item.explanation}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <RippleButton size="lg" variant="outline" onClick={() => setCurrentStep('start')} className="rounded-2xl px-10 h-16 font-headline text-lg border-2">
            Try Another Quiz
          </RippleButton>
          <RippleButton size="lg" onClick={() => window.location.href = '/dashboard'} className="rounded-2xl px-10 h-16 font-headline text-lg shadow-xl">
            Back to Dashboard
          </RippleButton>
        </div>
      </div>
    );
  }

  return null;
}
