
"use client"

import React, { useState } from 'react';
import { generateQuiz, GenerateQuizOutput } from '@/ai/flows/generate-quiz-flow';
import { provideQuizFeedback, QuizFeedbackOutput } from '@/ai/flows/provide-quiz-feedback';
import { generateMotivationalMessage } from '@/ai/flows/generate-motivational-message';
import { RippleButton } from '@/components/RippleButton';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Mascot } from '@/components/Mascot';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Loader2, CheckCircle2, XCircle, Sword, Trophy } from 'lucide-react';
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
      toast({ title: "Quest Failed", description: "The server is busy. Try again soon!", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const nextQuestion = () => {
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
      toast({ title: "Quest Error", description: "Couldn't analyze results. Try again later!", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (currentStep === 'start') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 md:space-y-10 animate-in fade-in duration-500 max-w-xl mx-auto px-4">
        <Mascot size={180} className="animate-float w-32 h-32 md:w-44 md:h-44" />
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-black text-foreground tracking-tight">The Preposition Quest</h1>
          <p className="text-muted-foreground text-lg md:text-xl font-medium leading-relaxed">
            5 Challenges await you. Are you ready to level up your grammar skills?
          </p>
        </div>
        <RippleButton size="lg" onClick={startQuiz} disabled={loading} className="w-full h-16 font-black text-lg md:text-xl rounded-2xl shadow-xl shadow-primary/20">
          {loading ? (
            <>
              <Loader2 className="animate-spin mr-3 w-6 h-6" />
              Opening Portal...
            </>
          ) : (
            <>
              <Sword className="mr-3 h-6 w-6" />
              Begin Quest
            </>
          )}
        </RippleButton>
      </div>
    );
  }

  if (currentStep === 'playing' && quiz) {
    const q = quiz[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / quiz.length) * 100;

    return (
      <div className="max-w-2xl mx-auto space-y-8 md:space-y-10 animate-in fade-in duration-500 px-2">
        <div className="space-y-4 md:space-y-6">
          <div className="flex justify-between items-end">
             <div className="space-y-1">
               <p className="text-xs md:text-sm font-black text-primary uppercase tracking-widest">Ongoing Quest</p>
               <h3 className="text-xl md:text-2xl font-black">Stage {currentQuestionIndex + 1} of {quiz.length}</h3>
             </div>
          </div>
          <Progress value={progress} className="h-3 md:h-4 bg-primary/10" />
        </div>

        <Card className="game-card border-none overflow-hidden rounded-[2rem]">
          <CardHeader className="bg-primary/5 border-b p-6 md:p-10">
            <CardTitle className="text-xl md:text-2xl text-center leading-relaxed font-black text-foreground">{q.question}</CardTitle>
          </CardHeader>
          <CardContent className="p-6 md:p-10">
            <RadioGroup onValueChange={handleAnswer} value={userAnswers[currentQuestionIndex]}>
              <div className="grid grid-cols-1 gap-4 md:gap-5">
                {q.options.map((option, idx) => (
                  <Label
                    key={idx}
                    className={`flex items-center gap-4 p-4 md:p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                      userAnswers[currentQuestionIndex] === option 
                        ? 'bg-primary/5 border-primary shadow-sm scale-[1.02]' 
                        : 'bg-white border-primary/5 hover:border-primary/20 hover:bg-muted/30'
                    }`}
                  >
                    <RadioGroupItem value={option} className="w-5 h-5 md:w-6 md:h-6" />
                    <span className="text-lg md:text-xl font-bold">{option}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
          <CardFooter className="p-6 md:p-10 pt-0">
            <RippleButton 
              className="w-full h-14 md:h-16 text-lg md:text-xl font-black rounded-2xl" 
              disabled={!userAnswers[currentQuestionIndex]} 
              onClick={nextQuestion}
            >
              {currentQuestionIndex === quiz.length - 1 ? 'Finish Quest' : 'Next Stage'}
            </RippleButton>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (currentStep === 'results' && feedback) {
    const correctCount = feedback.individualFeedback.filter(f => f.isCorrect).length;

    return (
      <div className="max-w-3xl mx-auto space-y-8 md:space-y-10 animate-in fade-in duration-500 pb-20 px-2">
        <Card className="text-center p-8 md:p-12 bg-white game-card border-none rounded-[2rem]">
          <div className="space-y-6">
            <Trophy className="w-12 h-12 md:w-16 md:h-16 text-accent mx-auto" />
            <h1 className="text-3xl md:text-4xl font-black">Quest Complete!</h1>
            <div className="space-y-1">
               <p className="text-5xl md:text-6xl font-black text-primary">{correctCount} / {quiz?.length}</p>
               <p className="text-[10px] md:text-sm font-black text-muted-foreground uppercase tracking-[0.3em]">Challenges Passed</p>
            </div>
            <p className="text-lg md:text-xl font-bold text-muted-foreground italic bg-muted/30 p-4 md:p-6 rounded-2xl">"{motivationalMessage}"</p>
          </div>
        </Card>

        <div className="space-y-6">
          <h3 className="text-xl md:text-2xl font-black border-b-4 border-primary/10 pb-4">Quest Log</h3>
          <div className="grid gap-4 md:gap-6">
            {feedback.individualFeedback.map((item, idx) => (
              <Card key={idx} className={`game-card border-none border-l-8 rounded-[1.5rem] ${item.isCorrect ? 'border-l-green-500' : 'border-l-red-500'}`}>
                <CardContent className="p-6 md:p-8 space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-3 flex-1">
                      <p className="font-black text-lg md:text-xl leading-relaxed">{item.question}</p>
                      <div className="flex flex-wrap gap-x-6 gap-y-4 text-sm">
                        <div className="font-bold">
                          <p className="text-muted-foreground uppercase tracking-wider text-[9px] mb-1">Your Answer:</p>
                          <p className="text-base md:text-lg">{item.userAnswer}</p>
                        </div>
                        {!item.isCorrect && (
                          <div className="font-bold">
                            <p className="text-muted-foreground uppercase tracking-wider text-[9px] mb-1">Correct Answer:</p>
                            <p className="text-base md:text-lg text-green-600">{item.correctAnswer}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    {item.isCorrect ? (
                      <CheckCircle2 className="text-green-500 w-6 h-6 md:w-8 md:h-8 shrink-0" />
                    ) : (
                      <XCircle className="text-red-500 w-6 h-6 md:w-8 md:h-8 shrink-0" />
                    )}
                  </div>
                  <div className="p-4 md:p-6 bg-primary/5 rounded-2xl border-2 border-primary/5">
                    <p className="text-primary mb-2 font-black uppercase text-[9px] tracking-widest">Wise Guidance</p>
                    <p className="font-bold text-sm md:text-base text-muted-foreground leading-relaxed">{item.explanation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 pt-6">
          <RippleButton variant="outline" onClick={() => setCurrentStep('start')} className="w-full sm:w-auto px-12 h-16 text-lg font-black rounded-2xl border-2">
            New Quest
          </RippleButton>
          <RippleButton onClick={() => window.location.href = '/dashboard'} className="w-full sm:w-auto px-12 h-16 text-lg font-black rounded-2xl">
            Back Home
          </RippleButton>
        </div>
      </div>
    );
  }

  return null;
}
