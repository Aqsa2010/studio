'use client';

import { useState } from 'react';
import type { Prompt, Task } from '@/lib/types';
import Header from '@/components/app/header';
import PromptSelector from '@/components/app/prompt-selector';
import PlannerView from '@/components/app/planner-view';

export default function Home() {
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);

  const handlePromptSelect = (prompt: Prompt) => {
    setSelectedPrompt(prompt);
    setTasks([]); // Reset tasks when a new prompt is selected
  };

  const handleBackToPrompts = () => {
    setSelectedPrompt(null);
    setTasks([]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {!selectedPrompt ? (
            <PromptSelector onSelectPrompt={handlePromptSelect} />
          ) : (
            <PlannerView
              prompt={selectedPrompt}
              tasks={tasks}
              setTasks={setTasks}
              onBack={handleBackToPrompts}
            />
          )}
        </div>
      </main>
    </div>
  );
}
