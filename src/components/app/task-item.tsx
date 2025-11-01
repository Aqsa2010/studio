'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { Task } from '@/lib/types';
import { Trash2, Clock, Info } from 'lucide-react';

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const priorityColors = {
    High: 'bg-red-500/20 text-red-500 border-red-500/30 hover:bg-red-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30 hover:bg-yellow-500/30',
    Low: 'bg-green-500/20 text-green-500 border-green-500/30 hover:bg-green-500/30',
  };

  return (
    <div className="flex items-center gap-4 p-2 rounded-lg transition-colors hover:bg-muted/50">
      <Checkbox
        id={`task-${task.id}`}
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        aria-label={`Mark task ${task.name} as ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <label
        htmlFor={`task-${task.id}`}
        className={cn(
          'flex-grow text-sm font-medium transition-colors',
          task.completed ? 'text-muted-foreground line-through' : 'text-foreground'
        )}
      >
        {task.name}
      </label>
      <Badge
        variant="outline"
        className={cn('hidden sm:inline-flex', priorityColors[task.priority])}
      >
        {task.priority}
      </Badge>
      {task.estimatedTime && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-1 text-sm text-muted-foreground cursor-help">
                <Clock className="h-4 w-4" />
                <span>{task.estimatedTime} min</span>
              </div>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p className="font-bold flex items-center gap-1"><Info className="h-4 w-4" /> AI Suggestion</p>
              <p>{task.reasoning}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 shrink-0"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task ${task.name}`}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
