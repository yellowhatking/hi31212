'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { getRewardRecommendations } from '@/lib/actions';
import type { AnalyzeRewardTrendsOutput } from '@/ai/flows/analyze-reward-trends';
import { Sparkles, Bot, Wand2, Lightbulb } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AnalyzerForm() {
  const [userActivity, setUserActivity] = useState('');
  const [marketTrends, setMarketTrends] = useState('');
  const [result, setResult] = useState<AnalyzeRewardTrendsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    const response = await getRewardRecommendations({
      userActivityData: userActivity,
      currentMarketTrends: marketTrends,
    });

    if (response.success && response.data) {
      setResult(response.data);
    } else {
      setError(response.error);
    }
    setLoading(false);
  };
  
  const handlePrefill = () => {
    setUserActivity('Users have shown high engagement with gaming-related giveaways (PlayStation, Xbox). A recent survey indicates a growing interest in streaming services like Netflix and Spotify. The most active user demographic is 18-30 years old.');
    setMarketTrends('There is a seasonal surge in demand for Amazon gift cards due to upcoming holidays. Tech gift cards (Apple, Google Play) are consistently popular. There is a new trend towards food delivery services like Uber Eats and DoorDash.');
  };

  return (
    <Card className="border-accent/20 bg-card/70 backdrop-blur-sm">
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline uppercase">
            <Wand2 className="text-accent" />
            Analyze Your Data
          </CardTitle>
          <CardDescription>
            Input user activity and market trends to receive AI-powered gift card recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid w-full gap-2">
            <Label htmlFor="user-activity">User Activity Data</Label>
            <Textarea
              id="user-activity"
              placeholder="e.g., Past giveaway participation, gift card preferences, demographics..."
              value={userActivity}
              onChange={(e) => setUserActivity(e.target.value)}
              rows={5}
              required
              className="bg-background/50 border-accent/30 focus:border-accent"
            />
          </div>
          <div className="grid w-full gap-2">
            <Label htmlFor="market-trends">Current Market Trends</Label>
            <Textarea
              id="market-trends"
              placeholder="e.g., Popular gift cards, seasonal demand, relevant news..."
              value={marketTrends}
              onChange={(e) => setMarketTrends(e.target.value)}
              rows={5}
              required
              className="bg-background/50 border-accent/30 focus:border-accent"
            />
          </div>
           <Button type="button" variant="link" onClick={handlePrefill} className="text-accent">
              Prefill with sample data
           </Button>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={loading} className="font-bold uppercase bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_theme(colors.primary)] transition-all hover:shadow-[0_0_30px_theme(colors.primary)] hover:scale-105">
            {loading ? 'Analyzing...' : 'Get Recommendations'}
            <Sparkles className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </form>

      {loading && (
        <div className="p-6">
          <div className="space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-8 w-1/3 mt-4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      )}

      {error && (
         <div className="p-6">
            <Alert variant="destructive">
              <AlertTitle>Analysis Failed</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
         </div>
      )}

      {result && (
        <div className="p-6 border-t mt-4 border-accent/20">
          <h3 className="text-2xl font-headline font-bold mb-4 flex items-center gap-2 uppercase"><Bot className="text-accent"/> AI Recommendations</h3>
          <div className="mb-6">
            <h4 className="font-bold text-lg flex items-center gap-2 uppercase"><Sparkles className="text-accent w-5 h-5"/> Recommended Gift Cards</h4>
            <ul className="list-disc list-inside mt-2 space-y-1">
              {result.recommendedGiftCards.map((card) => (
                <li key={card}>{card}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg flex items-center gap-2 uppercase"><Lightbulb className="text-accent w-5 h-5"/> Rationale</h4>
            <p className="text-muted-foreground mt-2 whitespace-pre-wrap">{result.rationale}</p>
          </div>
        </div>
      )}
    </Card>
  );
}
