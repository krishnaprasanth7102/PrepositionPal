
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
import { Loader2, CheckCircle2, XCircle, BookOpen, GraduationCap } from 'lucide-react';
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
      toast({ title: "Service Unavailable", description: "Unable to load the quiz. Please try again later.", variant: "destructive" });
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
        studentName: 'Student',
        quizScore: score,
        quizTotalQuestions: quiz.length,
        quizTopic: 'Prepositions'
      });

      setFeedback(quizResult);
      setMotivationalMessage(messageResult.message);
      setCurrentStep('results');
    } catch (error) {
      toast({ title: "Analysis Error", description: "Could not generate feedback at this time.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (currentStep === 'start') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-fade-in max-w-xl mx-auto">
        <Mascot size={150} />
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Quiz Center</h1>
          <p className="text-muted-foreground text-lg">
            Complete a series of 5 preposition questions tailored to your current level.
          </p>
        </div>
        <RippleButton size="lg" onClick={startQuiz} disabled={loading} className="w-full h-14 font-semibold text-lg">
          {loading ? (
            <>
              <Loader2 className="animate-spin mr-2" />
              Generating Quiz...
            </>
          ) : (
            <>
              <BookOpen className="mr-2 h-5 w-5" />
              Start Quiz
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
      <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
        <div className="space-y-4">
          <div className="flex justify-between items-end">
             <div className="space-y-1">
               <p className="text-sm font-semibold text-primary uppercase">Quiz in Progress</p>
               <h3 className="text-xl font-bold">Question {currentQuestionIndex + 1} of {quiz.length}</h3>
             </div>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card>
          <CardHeader className="bg-secondary/50 border-b p-8">
            <CardTitle className="text-xl text-center leading-relaxed font-semibold">{q.question}</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <RadioGroup onValueChange={handleAnswer} value={userAnswers[currentQuestionIndex]}>
              <div className="grid grid-cols-1 gap-4">
                {q.options.map((option, idx) => (
                  <Label
                    key={idx}
                    className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      userAnswers[currentQuestionIndex] === option 
                        ? 'bg-primary/5 border-primary' 
                        : 'bg-white border-transparent hover:border-muted hover:bg-muted/50'
                    }`}
                  >
                    <RadioGroupItem value={option} />
                    <span className="text-lg font-medium">{option}</span>
                  </Label>
                ))}
              </div>
            </RadioGroup>
          </CardContent>
          <CardFooter className="p-8 pt-0">
            <RippleButton 
              className="w-full h-12 text-lg font-semibold" 
              disabled={!userAnswers[currentQuestionIndex]} 
              onClick={nextQuestion}
            >
              {currentQuestionIndex === quiz.length - 1 ? 'Submit Answers' : 'Next Question'}
            </RippleButton>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (currentStep === 'results' && feedback) {
    const correctCount = feedback.individualFeedback.filter(f => f.isCorrect).length;

    return (
      <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-10">
        <Card className="text-center p-10 bg-primary/5 border-primary/20">
          <div className="space-y-4">
            <GraduationCap className="w-12 h-12 text-primary mx-auto" />
            <h1 className="text-3xl font-bold">Quiz Results</h1>
            <p className="text-5xl font-bold text-primary">{correctCount} / {quiz?.length}</p>
            <p className="text-muted-foreground italic">"{motivationalMessage}"</p>
          </div>
        </Card>

        <div className="space-y-4">
          <h3 className="text-xl font-bold border-b pb-2">Detailed Review</h3>
          <div className="grid gap-4">
            {feedback.individualFeedback.map((item, idx) => (
              <Card key={idx} className={`border-l-4 ${item.isCorrect ? 'border-l-green-500' : 'border-l-red-500'}`}>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <p className="font-semibold text-lg">{item.question}</p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <p><span className="text-muted-foreground">Your answer:</span> <span className="font-bold">{item.userAnswer}</span></p>
                        {!item.isCorrect && (
                          <p><span className="text-muted-foreground">Correct answer:</span> <span className="font-bold text-green-600">{item.correctAnswer}</span></p>
                        )}
                      </div>
                    </div>
                    {item.isCorrect ? (
                      <CheckCircle2 className="text-green-500 w-6 h-6" />
                    ) : (
                      <XCircle className="text-red-500 w-6 h-6" />
                    )}
                  </div>
                  <div className="p-4 bg-muted/30 rounded-lg text-sm">
                    <p className="text-muted-foreground mb-1 font-bold uppercase text-[10px]">Explanation</p>
                    <p>{item.explanation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <RippleButton variant="outline" onClick={() => setCurrentStep('start')} className="px-10 h-12">
            Try Again
          </RippleButton>
          <RippleButton onClick={() => window.location.href = '/dashboard'} className="px-10 h-12">
            Back to Dashboard
          </RippleButton>
        </div>
      </div>
    );
  }

  return null;
}
