'use client';

import { prompts } from '@/lib/prompts';
import type { Prompt } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

type PromptSelectorProps = {
  onSelectPrompt: (prompt: Prompt) => void;
};

export default function PromptSelector({ onSelectPrompt }: PromptSelectorProps) {
  return (
    <div className="animate-in fade-in-0 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
          A Better Day Awaits
        </h2>
        <p className="mt-2 text-lg text-muted-foreground">
          Choose a prompt to mindfully structure your day.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {prompts.map((prompt) => (
          <Card
            key={prompt.id}
            onClick={() => onSelectPrompt(prompt)}
            className="cursor-pointer transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1"
          >
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg">
                  <prompt.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <CardTitle className="font-headline text-xl text-foreground">{prompt.title}</CardTitle>
                  <CardDescription className="mt-2 text-muted-foreground">
                    {prompt.description}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
