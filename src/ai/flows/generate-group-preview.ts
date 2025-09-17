'use server';

/**
 * @fileOverview WhatsApp group preview generator flow.
 *
 * - generateGroupPreview - A function that generates a preview of a WhatsApp group.
 * - GenerateGroupPreviewInput - The input type for the generateGroupPreview function.
 * - GenerateGroupPreviewOutput - The return type for the generateGroupPreview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateGroupPreviewInputSchema = z.object({
  recentMessages: z
    .string()
    .describe('A snippet of recent messages from the WhatsApp group.'),
});
export type GenerateGroupPreviewInput = z.infer<typeof GenerateGroupPreviewInputSchema>;

const GenerateGroupPreviewOutputSchema = z.object({
  title: z.string().describe('The title of the WhatsApp group.'),
  description: z.string().describe('A summary of the WhatsApp group content and activity.'),
});
export type GenerateGroupPreviewOutput = z.infer<typeof GenerateGroupPreviewOutputSchema>;

export async function generateGroupPreview(input: GenerateGroupPreviewInput): Promise<GenerateGroupPreviewOutput> {
  return generateGroupPreviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateGroupPreviewPrompt',
  input: {schema: GenerateGroupPreviewInputSchema},
  output: {schema: GenerateGroupPreviewOutputSchema},
  prompt: `You are an AI assistant designed to provide previews for WhatsApp groups.

  Based on the recent messages provided, generate a concise title and description that accurately reflects the group's content and activity.

  Recent Messages:
  {{recentMessages}}`,
});

const generateGroupPreviewFlow = ai.defineFlow(
  {
    name: 'generateGroupPreviewFlow',
    inputSchema: GenerateGroupPreviewInputSchema,
    outputSchema: GenerateGroupPreviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
