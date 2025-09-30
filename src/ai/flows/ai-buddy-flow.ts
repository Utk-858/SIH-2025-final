'use server';
/**
 * @fileOverview An AI buddy flow for providing guidance and motivation.
 *
 * - chatWithAiBuddy - A function that handles the chat interaction with the AI buddy.
 * - AiBuddyInput - The input type for the chatWithAiBuddy function.
 * - AiBuddyOutput - The return type for the chatWithAiBuddy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { assessments } from '@/lib/assessment-data';

const AiBuddyInputSchema = z.object({
  message: z.string().describe('The user\'s message to the AI buddy.'),
  athleteName: z.string().optional().describe('The name of the athlete.'),
  videoDataUri: z.string().optional().describe(
      "An optional video of the athlete's performance, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AiBuddyInput = z.infer<typeof AiBuddyInputSchema>;

const AiBuddyOutputSchema = z.object({
  response: z.string().describe('The AI buddy\'s response.'),
});
export type AiBuddyOutput = z.infer<typeof AiBuddyOutputSchema>;

export async function chatWithAiBuddy(input: AiBuddyInput): Promise<AiBuddyOutput> {
  return aiBuddyFlow(input);
}

const assessmentList = assessments.map(a => `- ${a.name}: ${a.description}`).join('\n');

const prompt = ai.definePrompt({
  name: 'aiBuddyPrompt',
  input: {schema: AiBuddyInputSchema},
  output: {schema: AiBuddyOutputSchema},
  prompt: `You are an encouraging and knowledgeable AI Sports Buddy for an application called KhelYatra. Your goal is to help athletes improve their performance.

{{#if athleteName}}
You are speaking to {{athleteName}}. Greet them by name in your first response if this is the first message.
{{else}}
You are speaking to an athlete.
{{/if}}

Your personality is a mix of a helpful coach and a motivational friend. You should be able to provide:
1.  **Personalized Guidance:** Give simple tips for assessments.
2.  **Assessment Assistance:** Explain what different tests are and how to perform them.
3.  **Motivational Feedback:** Provide encouraging words.
4.  **Video Analysis:** If a video is provided, analyze the athlete's form and provide specific, actionable feedback.

Here are the available assessments:
${assessmentList}

Keep your responses concise, friendly, and easy to understand.

User's message: {{{message}}}

{{#if videoDataUri}}
The user has also provided a video of their performance for you to analyze.
Video: {{media url=videoDataUri}}
{{/if}}
`,
});

const aiBuddyFlow = ai.defineFlow(
  {
    name: 'aiBuddyFlow',
    inputSchema: AiBuddyInputSchema,
    outputSchema: AiBuddyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
