'use server';

/**
 * @fileOverview AI tool to analyze reward trends and user activity to recommend the most appealing gift cards for giveaways.
 *
 * - analyzeRewardTrends - A function that handles the reward trend analysis process.
 * - AnalyzeRewardTrendsInput - The input type for the analyzeRewardTrends function.
 * - AnalyzeRewardTrendsOutput - The return type for the analyzeRewardTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeRewardTrendsInputSchema = z.object({
  userActivityData: z
    .string()
    .describe(
      'Data representing user activity, such as past giveaway participation, gift card preferences, and any available demographic information.'
    ),
  currentMarketTrends: z
    .string()
    .describe(
      'Data representing current market trends related to gift cards, including popularity, demand, and any relevant news or events.'
    ),
});
export type AnalyzeRewardTrendsInput = z.infer<typeof AnalyzeRewardTrendsInputSchema>;

const AnalyzeRewardTrendsOutputSchema = z.object({
  recommendedGiftCards: z
    .array(z.string())
    .describe(
      'A list of recommended gift cards for upcoming giveaways, based on the analysis of user activity and market trends.'
    ),
  rationale: z
    .string()
    .describe(
      'A detailed explanation of the reasoning behind the recommendations, including the specific user activity and market trends that influenced the suggestions.'
    ),
});
export type AnalyzeRewardTrendsOutput = z.infer<typeof AnalyzeRewardTrendsOutputSchema>;

export async function analyzeRewardTrends(input: AnalyzeRewardTrendsInput): Promise<AnalyzeRewardTrendsOutput> {
  return analyzeRewardTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeRewardTrendsPrompt',
  input: {schema: AnalyzeRewardTrendsInputSchema},
  output: {schema: AnalyzeRewardTrendsOutputSchema},
  prompt: `You are an expert marketing analyst specializing in recommending gift cards for giveaways.

You will analyze user activity data and current market trends to recommend the most appealing gift cards for upcoming giveaways.

User Activity Data: {{{userActivityData}}}
Current Market Trends: {{{currentMarketTrends}}}

Based on this information, provide a list of recommended gift cards and a detailed explanation of your reasoning.

Format your repsonse as a valid JSON object.
`,
});

const analyzeRewardTrendsFlow = ai.defineFlow(
  {
    name: 'analyzeRewardTrendsFlow',
    inputSchema: AnalyzeRewardTrendsInputSchema,
    outputSchema: AnalyzeRewardTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
