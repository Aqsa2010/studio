'use server';

import { generateMotivationalIntentionMessage } from '@/ai/flows/generate-motivational-intention-message';
import { suggestRealisticTimeEstimates } from '@/ai/flows/suggest-realistic-time-estimates';
import type { Task, Priority } from '@/lib/types';

export async function getMotivationalMessage(
  intention: string
): Promise<{ message: string | null; error: string | null }> {
  try {
    const result = await generateMotivationalIntentionMessage({ intention });
    return { message: result.motivationalMessage, error: null };
  } catch (error) {
    console.error('Error generating motivational message:', error);
    return {
      message: null,
      error: 'Failed to generate a motivational message. Please try again.',
    };
  }
}

export async function getTimeEstimates(
  tasks: Pick<Task, 'name' | 'priority'>[]
): Promise<{ estimates: { taskName: string; estimatedTimeMinutes: number; reasoning: string }[] | null; error: string | null }> {
  if (tasks.length === 0) {
    return { estimates: [], error: null };
  }

  try {
    const formattedTasks = tasks.map(task => ({
      taskName: task.name,
      priority: task.priority as string,
    }));
    const estimates = await suggestRealisticTimeEstimates({ tasks: formattedTasks });
    return { estimates, error: null };
  } catch (error) {
    console.error('Error suggesting time estimates:', error);
    return {
      estimates: null,
      error: 'Failed to get time estimates. Please try again.',
    };
  }
}
