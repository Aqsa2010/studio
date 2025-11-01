import { Rocket } from "lucide-react";

export default function Header() {
  return (
    <header className="py-4 px-4 md:px-8 border-b border-border/40">
      <div className="container mx-auto">
        <div className="flex items-center gap-2 max-w-4xl mx-auto">
          <Rocket className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-headline font-bold text-foreground">
            Day Optimizer
          </h1>
        </div>
      </div>
    </header>
  );
}
