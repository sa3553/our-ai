"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { HelpCircle, PlayCircle } from 'lucide-react';

export function QuizSection() {
  const { toast } = useToast();

  const handleStartQuiz = () => {
    toast({
      title: "Quiz Mode",
      description: "Quiz feature coming soon!",
    });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
          <HelpCircle className="h-8 w-8 text-primary" />
          <CardTitle className="text-3xl">Test Your Knowledge!</CardTitle>
        </div>
        <CardDescription>Engage with quizzes related to the video content.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center space-y-4">
        <p className="text-muted-foreground text-center">
          Ready to check your understanding? Quizzes will appear here after video generation.
        </p>
        <Button size="lg" onClick={handleStartQuiz} className="text-lg">
          <PlayCircle className="mr-2 h-5 w-5" />
          Start Quiz (Coming Soon)
        </Button>
      </CardContent>
    </Card>
  );
}
