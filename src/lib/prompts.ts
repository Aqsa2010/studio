import { ListTodo, CalendarClock, Sparkles, Zap } from 'lucide-react';
import type { Prompt } from './types';

export const prompts: Prompt[] = [
  {
    id: 'focused-starter',
    title: 'The Focused Starter',
    description: 'What are the top 3 tasks you must complete today to feel productive and move your biggest goal forward? Start there.',
    icon: ListTodo,
  },
  {
    id: 'time-blocking',
    title: 'The Time-Blocking Prompt',
    description: "It's a fresh day! Review your scheduled meetings, then block out time for your most important, deep-work task. What time slot is reserved?",
    icon: CalendarClock,
  },
  {
    id: 'intention-setter',
    title: 'The Intention Setter',
    description: 'Before diving into tasks, take a moment. What is your intention for today—the single feeling or result you want to focus on? Now, list the tasks that align with it.',
    icon: Sparkles,
  },
  {
    id: 'simple-direct',
    title: 'The Simple & Direct Prompt',
    description: 'Plan Your Success: What are you doing today to make tomorrow easier?',
    icon: Zap,
  },
];
