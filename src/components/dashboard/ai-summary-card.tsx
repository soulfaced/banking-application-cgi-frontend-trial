'use client';
import { useState } from 'react';
import { summarizeAccountActivity } from '@/ai/flows/account-activity-summarization';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Bot, Sparkles } from 'lucide-react';
import { transactions } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export function AiSummaryCard() {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary('');

    try {
      // Format transactions into a string for the AI model
      const activityString = transactions
        .map(
          (t) =>
            `Date: ${t.date}, Type: ${t.type}, Amount: $${t.amount.toFixed(
              2
            )}, Description: ${t.description}`
        )
        .join('\n');

      const result = await summarizeAccountActivity({
        accountActivity: activityString,
      });

      setSummary(result.summary);
    } catch (error) {
      console.error('AI Summary Error:', error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Summary',
        description: 'Could not generate AI summary. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>AI Financial Assistant</CardTitle>
            <CardDescription>
              Get a smart summary of your account activity.
            </CardDescription>
          </div>
          <Bot className="h-8 w-8 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {summary && !isLoading && (
          <p className="text-sm text-muted-foreground">{summary}</p>
        )}
        {!summary && !isLoading && (
           <div className="text-center text-sm text-muted-foreground p-4 border-dashed border-2 rounded-lg">
            Click the button below to generate an AI-powered summary of your recent financial activity.
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleGenerateSummary}
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? (
            'Generating...'
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Summary
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
