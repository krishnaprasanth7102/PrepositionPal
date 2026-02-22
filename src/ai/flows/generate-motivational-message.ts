'use server';
/**
 * @fileOverview A Genkit flow for generating personalized motivational messages based on quiz performance.
 *
 * - generateMotivationalMessage - A function that generates a motivational message.
 * - GenerateMotivationalMessageInput - The input type for the generateMotivationalMessage function.
 * - GenerateMotivationalMessageOutput - The return type for the generateMotivationalMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMotivationalMessageInputSchema = z.object({
  studentName: z.string().describe("The student's name."),
  quizScore: z.number().min(0).max(100).describe('The percentage score the student achieved in the quiz.'),
  quizTotalQuestions: z.number().int().positive().describe('The total number of questions in the quiz.'),
  quizTopic: z.string().describe('The topic of the quiz (e.g., "prepositions").'),
});
export type GenerateMotivationalMessageInput = z.infer<typeof GenerateMotivationalMessageInputSchema>;

const GenerateMotivationalMessageOutputSchema = z.object({
  message: z.string().describe('An inspiring and personalized motivational message.'),
});
export type GenerateMotivationalMessageOutput = z.infer<typeof GenerateMotivationalMessageOutputSchema>;

export async function generateMotivationalMessage(input: GenerateMotivationalMessageInput): Promise<GenerateMotivationalMessageOutput> {
  return motivationalMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'motivationalMessagePrompt',
  input: {schema: GenerateMotivationalMessageInputSchema},
  output: {schema: GenerateMotivationalMessageOutputSchema},
  prompt: `Hello {{{studentName}}}! You just completed a quiz on {{{quizTopic}}}. You scored {{{quizScore}}}% out of {{{quizTotalQuestions}}} questions. Keep up the amazing work!

Here's a special message for you:

{{#if (gte quizScore 90)}}
Wow, {{{studentName}}}! An incredible score of {{{quizScore}}}%! You're a true champion at {{{quizTopic}}}! Your hard work is really shining through. Keep exploring and learning, you're doing brilliantly!
{{else if (gte quizScore 70)}}
Fantastic job, {{{studentName}}}! A great score of {{{quizScore}}}%! You're really getting the hang of {{{quizTopic}}}. Every step you take helps you learn more. Keep practicing and you'll master it!
{{else if (gte quizScore 50)}}
Good effort, {{{studentName}}}! You scored {{{quizScore}}}%. Learning is a journey, and every quiz helps you grow. Take a moment to review the parts that were tricky, and you'll do even better next time! You've got this!
{{else}}
It's okay, {{{studentName}}}! You scored {{{quizScore}}}% this time. Learning new things can be challenging, but every try makes you stronger. Don't give up! Look back at the questions, learn from them, and try again. Your effort is what truly matters!
{{/if}}`,
});

const motivationalMessageFlow = ai.defineFlow(
  {
    name: 'motivationalMessageFlow',
    inputSchema: GenerateMotivationalMessageInputSchema,
    outputSchema: GenerateMotivationalMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
