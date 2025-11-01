'use client';

import { useState, useMemo, Fragment } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { v4 as uuidv4 } from 'uuid';

import { getMotivationalMessage, getTimeEstimates } from '@/app/actions';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Prompt, Task } from '@/lib/types';
import TaskItem from './task-item';
import { ArrowLeft, BrainCircuit, Lightbulb, Loader2 } from 'lucide-react';
import { Separator } from '../ui/separator';
import { Label } from '../ui/label';

const formSchema = z.object({
  name: z.string().min(3, 'Task name must be at least 3 characters.'),
  priority: z.enum(['High', 'Medium', 'Low']),
});

type PlannerViewProps = {
  prompt: Prompt;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  onBack: () => void;
};

export default function PlannerView({ prompt, tasks, setTasks, onBack }: PlannerViewProps) {
  const { toast } = useToast();
  const [intention, setIntention] = useState('');
  const [motivationalMessage, setMotivationalMessage] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isMotivationLoading, setIsMotivationLoading] = useState(false);

  const [meetings, setMeetings] = useState('');
  const [deepWorkSlot, setDeepWorkSlot] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      priority: 'Medium',
    },
  });

  const progress = useMemo(() => {
    if (tasks.length === 0) return 0;
    const completedTasks = tasks.filter((task) => task.completed).length;
    return (completedTasks / tasks.length) * 100;
  }, [tasks]);

  const addTask = (values: z.infer<typeof formSchema>) => {
    if (prompt.id === 'focused-starter' && tasks.length >= 3) {
      toast({
        variant: 'destructive',
        title: 'Task Limit Reached',
        description: 'The "Focused Starter" prompt is limited to 3 tasks to ensure focus.',
      });
      return;
    }
    const newTask: Task = {
      id: uuidv4(),
      completed: false,
      ...values,
    };
    setTasks((prev) => [...prev, newTask]);
    form.reset();
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  
  const handleSetIntention = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!intention) return;
    setIsMotivationLoading(true);
    const { message, error } = await getMotivationalMessage(intention);
    if (error) {
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: error,
      });
    }
    if (message) {
      setMotivationalMessage(message);
    }
    setIsMotivationLoading(false);
  };
  
  const handleGetTimeEstimates = async () => {
    setIsAiLoading(true);
    const { estimates, error } = await getTimeEstimates(tasks);
    if (error) {
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: error,
      });
    } else if (estimates) {
      setTasks(currentTasks => 
        currentTasks.map(task => {
          const estimate = estimates.find(e => e.taskName === task.name);
          return estimate ? {
            ...task,
            estimatedTime: estimate.estimatedTimeMinutes,
            reasoning: estimate.reasoning,
          } : task;
        })
      );
      toast({
        title: "Time estimates generated!",
        description: "AI has suggested time estimates for your tasks.",
      });
    }
    setIsAiLoading(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      <Button variant="ghost" onClick={onBack} className="pl-0">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Choose a different prompt
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-lg">
                <prompt.icon className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="font-headline text-xl">{prompt.title}</CardTitle>
                <CardDescription className="mt-1">{prompt.description}</CardDescription>
              </div>
          </div>
        </CardHeader>
      </Card>
      
      {prompt.id === 'intention-setter' && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center gap-2">
              <Lightbulb className="text-primary"/>
              Set Your Daily Intention
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSetIntention} className="flex items-start gap-2">
              <Input
                value={intention}
                onChange={(e) => setIntention(e.target.value)}
                placeholder="e.g., to be focused and present"
                className="flex-grow"
              />
              <Button type="submit" disabled={isMotivationLoading || !intention}>
                {isMotivationLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Set
              </Button>
            </form>
            {motivationalMessage && (
               <Alert className="mt-4 border-primary/50">
                  <Lightbulb className="h-4 w-4 text-primary" />
                  <AlertTitle className="text-primary font-bold">Your Daily Focus</AlertTitle>
                  <AlertDescription>
                    {motivationalMessage}
                  </AlertDescription>
                </Alert>
            )}
          </CardContent>
        </Card>
      )}

      {prompt.id === 'time-blocking' && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl">Time Blocking</CardTitle>
            <CardDescription>Note down your appointments and reserve time for deep work.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              <div>
                  <Label htmlFor="meetings">Scheduled Meetings & Appointments</Label>
                  <Textarea id="meetings" value={meetings} onChange={e => setMeetings(e.target.value)} placeholder="e.g., 10:00 - 10:30 Standup"/>
              </div>
              <div>
                  <Label htmlFor="deep-work">Deep Work Time Slot</Label>
                  <Input id="deep-work" value={deepWorkSlot} onChange={e => setDeepWorkSlot(e.target.value)} placeholder="e.g., 14:00 - 16:00" />
              </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Plan Your Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(addTask)} className="flex flex-col md:flex-row items-start gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="flex-grow w-full">
                    <FormLabel className="sr-only">Task Name</FormLabel>
                    <FormControl>
                      <Input placeholder="What's the next action?" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="priority"
                render={({ field }) => (
                  <FormItem className="w-full md:w-48">
                    <FormLabel className="sr-only">Priority</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Set priority" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="High">High Priority</SelectItem>
                        <SelectItem value="Medium">Medium Priority</SelectItem>
                        <SelectItem value="Low">Low Priority</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full md:w-auto">Add Task</Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {tasks.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl">Today's Focus</CardTitle>
            <div className="flex items-center gap-4 pt-2">
              <Progress value={progress} className="flex-1" />
              <span className="text-sm font-medium text-muted-foreground">{Math.round(progress)}% Complete</span>
            </div>
          </CardHeader>
          <CardContent>
             <div className="space-y-2">
                {tasks.map((task, index) => (
                  <Fragment key={task.id}>
                    <TaskItem
                      task={task}
                      onToggle={toggleTask}
                      onDelete={deleteTask}
                    />
                    {index < tasks.length -1 && <Separator/>}
                  </Fragment>
                ))}
            </div>
            <div className="mt-6 flex justify-end">
              <Button onClick={handleGetTimeEstimates} disabled={isAiLoading}>
                  {isAiLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <BrainCircuit className="mr-2 h-4 w-4" />
                  )}
                  Get Smart Time Suggestions
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

    </div>
  );
}
