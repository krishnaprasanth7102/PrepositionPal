'use server';
/**
 * @fileOverview A Genkit flow that provides personalized feedback on a completed quiz.
 *
 * - provideQuizFeedback - A function that handles the quiz feedback generation process.
 * - QuizFeedbackInput - The input type for the provideQuizFeedback function.
 * - QuizFeedbackOutput - The return type for the provideQuizFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuizFeedbackInputSchema = z.object({
  quizTitle: z.string().describe('The title of the quiz.'),
  questions: z.array(z.string()).describe('An array of quiz questions.'),
  correctAnswers:
    z.array(z.string()).describe('An array of correct answers corresponding to the questions.'),
  userAnswers: z.array(z.string()).describe('An array of the user\'s submitted answers.'),
  classLevel:
    z.enum(['Beginner', 'Intermediate', 'Advanced']).describe(
      'The difficulty level of the quiz, used to adjust feedback tone and complexity.'
    ),
});
export type QuizFeedbackInput = z.infer<typeof QuizFeedbackInputSchema>;

const IndividualFeedbackSchema = z.object({
  question: z.string().describe('The original quiz question.'),
  userAnswer: z.string().describe('The answer provided by the user.'),
  correctAnswer: z.string().describe('The correct answer for the question.'),
  isCorrect: z.boolean().describe('Whether the user\'s answer was correct.'),
  explanation:
    z.string().describe(
      'A clear and concise explanation for the answer. If incorrect, gently explain why and guide towards correct understanding. If correct, reinforce understanding.'
    ),
});

const QuizFeedbackOutputSchema = z.object({
  overallFeedback:
    z.string().describe(
      'An encouraging and personalized overall feedback message for the quiz, considering the student\'s performance and class level.'
    ),
  individualFeedback:
    z.array(IndividualFeedbackSchema).describe('An array of detailed feedback objects for each question.'),
});
export type QuizFeedbackOutput = z.infer<typeof QuizFeedbackOutputSchema>;

export async function provideQuizFeedback(
  input: QuizFeedbackInput
): Promise<QuizFeedbackOutput> {
  return quizFeedbackFlow(input);
}

const QuizFeedbackPromptInputSchema = z.object({
  quizTitle: z.string().describe('The title of the quiz.'),
  classLevel:
    z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The difficulty level of the quiz.'),
  quizItems:
    z.array(
      z.object({
        questionNumber: z.number(),
        question: z.string(),
        userAnswer: z.string(),
        correctAnswer: z.string(),
      })
    ).describe('An array of quiz items, each containing question, user answer, and correct answer.'),
});

const quizFeedbackPrompt = ai.definePrompt({
  name: 'quizFeedbackPrompt',
  input: {schema: QuizFeedbackPromptInputSchema},
  output: {schema: QuizFeedbackOutputSchema},
  prompt: `You are an encouraging and helpful English grammar tutor for students learning prepositions.\nYour goal is to provide personalized and constructive feedback on a completed quiz.\nThe student is currently at a {{classLevel}} level.\n\nHere are the quiz details:\nQuiz Title: {{{quizTitle}}}\n\nPlease provide an overall feedback message first, then provide detailed feedback for each question in a structured JSON array format.\nFor each question, determine if the user's answer is correct, then provide the user's answer, the correct answer, and a clear, concise explanation. If the answer is incorrect, gently explain why and guide them towards the correct understanding. If the answer is correct, reinforce their understanding.\n\nHere are the quiz items, including questions, user answers, and correct answers:\n{{#each quizItems}}\nQuestion {{questionNumber}}: {{{question}}}\nUser Answer: {{{userAnswer}}}\nCorrect Answer: {{{correctAnswer}}}\n---\n{{/each}}\n`,
});

const quizFeedbackFlow = ai.defineFlow(
  {
    name: 'quizFeedbackFlow',
    inputSchema: QuizFeedbackInputSchema,
    outputSchema: QuizFeedbackOutputSchema,
  },
  async input => {
    const quizItems = input.questions.map((q, index) => ({
      questionNumber: index + 1,
      question: q,
      userAnswer: input.userAnswers[index],
      correctAnswer: input.correctAnswers[index],
    }));

    const promptInput = {
      quizTitle: input.quizTitle,
      classLevel: input.classLevel,
      quizItems: quizItems,
    };

    const {output} = await quizFeedbackPrompt(promptInput);
    return output!;
  }
);
