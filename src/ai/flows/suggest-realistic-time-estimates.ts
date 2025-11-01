'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting realistic time estimates for tasks.
 *
 * - suggestRealisticTimeEstimates - A function that takes a list of tasks and returns time estimates for each.
 * - SuggestRealisticTimeEstimatesInput - The input type for the suggestRealisticTimeEstimates function.
 * - SuggestRealisticTimeEstimatesOutput - The output type for the suggestRealisticTimeEstimates function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRealisticTimeEstimatesInputSchema = z.object({
  tasks: z.array(
    z.object({
      taskName: z.string().describe('The name of the task.'),
      priority: z.string().describe('The priority of the task (e.g., high, medium, low).'),
    })
  ).describe('A list of tasks to estimate time for.')
});
export type SuggestRealisticTimeEstimatesInput = z.infer<typeof SuggestRealisticTimeEstimatesInputSchema>;

const SuggestRealisticTimeEstimatesOutputSchema = z.array(
  z.object({
    taskName: z.string().describe('The name of the task.'),
    estimatedTimeMinutes: z.number().describe('The estimated time in minutes to complete the task.'),
    reasoning: z.string().describe('The reasoning behind the time estimate.'),
  })
);
export type SuggestRealisticTimeEstimatesOutput = z.infer<typeof SuggestRealisticTimeEstimatesOutputSchema>;

export async function suggestRealisticTimeEstimates(input: SuggestRealisticTimeEstimatesInput): Promise<SuggestRealisticTimeEstimatesOutput> {
  return suggestRealisticTimeEstimatesFlow(input);
}

const estimateTimePrompt = ai.definePrompt({
  name: 'estimateTimePrompt',
  input: {schema: SuggestRealisticTimeEstimatesInputSchema},
  output: {schema: SuggestRealisticTimeEstimatesOutputSchema},
  prompt: `You are a time management expert.  Given a list of tasks with priorities, provide a realistic time estimate in minutes for each task.

Tasks:
{{#each tasks}}
- Task: {{taskName}}, Priority: {{priority}}
{{/each}}

For each task, provide a time estimate in minutes and a brief explanation of why you think that amount of time is appropriate.

Return your answer as a JSON array.
`,
});

const suggestRealisticTimeEstimatesFlow = ai.defineFlow(
  {
    name: 'suggestRealisticTimeEstimatesFlow',
    inputSchema: SuggestRealisticTimeEstimatesInputSchema,
    outputSchema: SuggestRealisticTimeEstimatesOutputSchema,
  },
  async input => {
    const {output} = await estimateTimePrompt(input);
    return output!;
  }
);
