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
import { Loader2, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function QuizPage() {
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz = useState<GenerateQuizOutput | null>(null);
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
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-headline">Ready for a Quiz?</h1>
          <p className="text-xl text-muted-foreground">Our AI will create 5 special questions just for you!</p>
        </div>
        <RippleButton size="lg" onClick={startQuiz} disabled={loading} className="h-16 px-12 text-xl rounded-2xl shadow-xl">
          {loading ? <Loader2 className="animate-spin mr-2" /> : "Generate My Quiz"}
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

        <Card className="rounded-3xl border-none shadow-2xl overflow-hidden bg-white/80">
          <CardHeader className="bg-primary/10 border-b border-primary/20 pb-8">
            <CardTitle className="text-2xl font-headline leading-relaxed">{q.question}</CardTitle>
          </CardHeader>
          <CardContent className="pt-8 px-8">
            <RadioGroup onValueChange={handleAnswer} value={userAnswers[currentQuestionIndex]}>
              <div className="space-y-4">
                {q.options.map((option, idx) => (
                  <Label
                    key={idx}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      userAnswers[currentQuestionIndex] === option 
                        ? 'bg-primary/10 border-primary shadow-sm' 
                        : 'hover:bg-muted border-transparent'
                    }`}
                  >
                    <RadioGroupItem value={option} className="border-2" />
                    <span className="text-lg font-medium">{option}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
          <CardFooter className="p-8">
            <RippleButton 
              className="w-full h-14 text-lg font-headline rounded-2xl" 
              disabled={!userAnswers[currentQuestionIndex]} 
              onClick={nextQuestion}
            >
              {currentQuestionIndex === quiz.length - 1 ? 'Finish Quiz' : 'Next Question'}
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
          <div className="inline-flex items-center justify-center p-6 bg-white rounded-full shadow-2xl border-4 border-primary">
             <span className="text-5xl font-black text-primary">{correctCount}/{quiz?.length}</span>
          </div>
          <h1 className="text-4xl font-black font-headline tracking-tight">Great Effort!</h1>
          <p className="text-lg text-muted-foreground bg-primary/5 p-6 rounded-3xl italic">
            "{motivationalMessage}"
          </p>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold font-headline flex items-center gap-2">
            <Sparkles className="text-primary" />
            Detailed Feedback
          </h3>
          {feedback.individualFeedback.map((item, idx) => (
            <Card key={idx} className={`rounded-3xl border-2 transition-all ${item.isCorrect ? 'border-secondary/30 bg-secondary/5' : 'border-destructive/30 bg-destructive/5'}`}>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-bold text-lg font-headline">{item.question}</p>
                    <p className="text-sm">
                      <span className="font-bold">Your answer:</span> {item.userAnswer}
                    </p>
                    {!item.isCorrect && (
                      <p className="text-sm font-bold text-secondary">
                        <span className="text-muted-foreground font-normal">Correct answer:</span> {item.correctAnswer}
                      </p>
                    )}
                  </div>
                  {item.isCorrect ? <CheckCircle2 className="text-secondary w-8 h-8 shrink-0" /> : <XCircle className="text-destructive w-8 h-8 shrink-0" />}
                </div>
                <div className="p-4 bg-white/50 rounded-2xl text-sm leading-relaxed border border-white">
                  <span className="font-bold mr-2">Why?</span>
                  {item.explanation}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center gap-4">
          <RippleButton size="lg" variant="outline" onClick={() => setCurrentStep('start')} className="rounded-2xl px-8 h-14 font-headline">
            Try Another Quiz
          </RippleButton>
          <RippleButton size="lg" onClick={() => window.location.href = '/dashboard'} className="rounded-2xl px-8 h-14 font-headline">
            Go to Dashboard
          </RippleButton>
        </div>
      </div>
    );
  }

  return null;
}