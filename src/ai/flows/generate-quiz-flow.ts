'use server';
/**
 * @fileOverview A Genkit flow for generating multiple-choice preposition quizzes.
 *
 * - generateQuiz - A function that handles the quiz generation process.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizInputSchema = z.object({
  classLevel: z
    .string()
    .describe('The student\u0027s class level (e.g., \'beginner\', \'intermediate\', \'advanced\', or a grade number).'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const QuizQuestionSchema = z.object({
  question: z.string().describe('The multiple-choice question about prepositions.'),
  options: z
    .array(z.string())
    .min(2)
    .describe('An array of multiple-choice options for the question.'),
  correctAnswer: z.string().describe('The correct answer among the options.'),
});

const GenerateQuizOutputSchema = z.array(QuizQuestionSchema).describe('An array of generated quiz questions.');
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const generateQuizPrompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `You are an AI assistant specialized in creating engaging and educational multiple-choice quizzes on English prepositions.

Generate 5 multiple-choice questions on prepositions for a student at the {{{classLevel}}} level.
Each question should have at least 3 options, and one correct answer.

Ensure the questions are appropriate for the specified class level.

Example:
Question: The cat sat ____ the mat.
Options: ["on", "under", "in"]
CorrectAnswer: on

Return the quiz in a JSON array format, where each object has 'question', 'options', and 'correctAnswer' fields.`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async input => {
    const {output} = await generateQuizPrompt(input);
    return output!;
  }
);
