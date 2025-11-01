'use server';
/**
 * @fileOverview Generates a motivational message based on the user's intention.
 *
 * - generateMotivationalIntentionMessage - A function that generates the motivational message.
 * - GenerateMotivationalIntentionMessageInput - The input type for the generateMotivationalIntentionMessage function.
 * - GenerateMotivationalIntentionMessageOutput - The return type for the generateMotivationalIntentionMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMotivationalIntentionMessageInputSchema = z.object({
  intention: z
    .string()
    .describe('The user-defined intention for the day.'),
});
export type GenerateMotivationalIntentionMessageInput = z.infer<
  typeof GenerateMotivationalIntentionMessageInputSchema
>;

const GenerateMotivationalIntentionMessageOutputSchema = z.object({
  motivationalMessage: z
    .string()
    .describe('A motivational message based on the intention.'),
});
export type GenerateMotivationalIntentionMessageOutput = z.infer<
  typeof GenerateMotivationalIntentionMessageOutputSchema
>;

export async function generateMotivationalIntentionMessage(
  input: GenerateMotivationalIntentionMessageInput
): Promise<GenerateMotivationalIntentionMessageOutput> {
  return generateMotivationalIntentionMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMotivationalIntentionMessagePrompt',
  input: {schema: GenerateMotivationalIntentionMessageInputSchema},
  output: {schema: GenerateMotivationalIntentionMessageOutputSchema},
  prompt: `Based on the intention: {{{intention}}}, generate a short motivational message to inspire the user throughout the day.`,
});

const generateMotivationalIntentionMessageFlow = ai.defineFlow(
  {
    name: 'generateMotivationalIntentionMessageFlow',
    inputSchema: GenerateMotivationalIntentionMessageInputSchema,
    outputSchema: GenerateMotivationalIntentionMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
