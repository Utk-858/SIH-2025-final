'use server';

import { generateErrorExplanation, GenerateErrorExplanationInput } from '@/ai/flows/generate-error-explanations';
import { chatWithAiBuddy, AiBuddyInput } from '@/ai/flows/ai-buddy-flow';
import { z } from 'zod';

const ExplainErrorSchema = z.object({
  query: z.string().min(3, "Query must be at least 3 characters long."),
});

interface ExplainErrorState {
  explanation?: string;
  error?: string;
  query?: string;
}

export async function explainError(prevState: ExplainErrorState, formData: FormData): Promise<ExplainErrorState> {
  const query = formData.get('query');
  const validatedFields = ExplainErrorSchema.safeParse({ query });
  
  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.query?.join(', '),
      query: typeof query === 'string' ? query : undefined,
    };
  }
  
  const input: GenerateErrorExplanationInput = {
    query: validatedFields.data.query,
  };
  
  try {
    const result = await generateErrorExplanation(input);
    return { explanation: result.explanation, query: input.query };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate explanation. Please try again.', query: input.query };
  }
}

const AiBuddySchema = z.object({
    message: z.string().min(1, "Message cannot be empty."),
    video: z.instanceof(File).optional(),
});

export interface AiBuddyState {
    messages: { role: 'user' | 'assistant'; content: string }[];
    error?: string;
}

export async function askAiBuddy(prevState: AiBuddyState, formData: FormData): Promise<AiBuddyState> {
    const message = formData.get('message');
    const video = formData.get('video');

    const validatedFields = AiBuddySchema.safeParse({ 
        message, 
        video: video instanceof File && video.size > 0 ? video : undefined,
    });
    
    if (!validatedFields.success) {
        return {
            ...prevState,
            error: validatedFields.error.flatten().fieldErrors.message?.join(', '),
        };
    }

    const { message: userMessage, video: videoFile } = validatedFields.data;
    const newMessages: AiBuddyState['messages'] = [...prevState.messages, { role: 'user', content: userMessage }];

    let videoDataUri: string | undefined;
    if (videoFile) {
        const buffer = Buffer.from(await videoFile.arrayBuffer());
        videoDataUri = `data:${videoFile.type};base64,${buffer.toString('base64')}`;
    }

    const input: AiBuddyInput = {
        message: userMessage,
        athleteName: 'Athlete', // You can replace this with actual user data later
        videoDataUri,
    };

    try {
        const result = await chatWithAiBuddy(input);
        return {
            messages: [...newMessages, { role: 'assistant', content: result.response }],
        };
    } catch (e) {
        console.error(e);
        return { 
            ...prevState,
            error: 'The AI Buddy is taking a break. Please try again in a moment.' 
        };
    }
}
