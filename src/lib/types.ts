export type Priority = 'High' | 'Medium' | 'Low';

export type Prompt = {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type Task = {
  id: string;
  name: string;
  priority: Priority;
  completed: boolean;
  estimatedTime?: number;
  reasoning?: string;
};
