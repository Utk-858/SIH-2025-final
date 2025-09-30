'use server';

/**
 * @fileOverview A flow for generating explanations for error cases in the KhelYatra application.
 *
 * - generateErrorExplanation - A function that takes a search query and returns a summary explanation for the error.
 * - GenerateErrorExplanationInput - The input type for the generateErrorExplanation function.
 * - GenerateErrorExplanationOutput - The return type for the generateErrorExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateErrorExplanationInputSchema = z.object({
  query: z
    .string()
    .describe('The search query for the error explanation.'),
});
export type GenerateErrorExplanationInput = z.infer<typeof GenerateErrorExplanationInputSchema>;

const GenerateErrorExplanationOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A summary explanation of the error case.'),
});
export type GenerateErrorExplanationOutput = z.infer<typeof GenerateErrorExplanationOutputSchema>;

export async function generateErrorExplanation(
  input: GenerateErrorExplanationInput
): Promise<GenerateErrorExplanationOutput> {
  return generateErrorExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateErrorExplanationPrompt',
  input: {schema: GenerateErrorExplanationInputSchema},
  output: {schema: GenerateErrorExplanationOutputSchema},
  prompt: `You are an AI assistant that provides explanations for error cases in the KhelYatra application.

  Based on the user's query, generate a concise and informative summary explaining the error.

  Query: {{{query}}}`,
});

const generateErrorExplanationFlow = ai.defineFlow(
  {
    name: 'generateErrorExplanationFlow',
    inputSchema: GenerateErrorExplanationInputSchema,
    outputSchema: GenerateErrorExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
