'use server';

import { analyzeRewardTrends, AnalyzeRewardTrendsInput, AnalyzeRewardTrendsOutput } from '@/ai/flows/analyze-reward-trends';

export async function getRewardRecommendations(
  input: AnalyzeRewardTrendsInput
): Promise<{ success: boolean; data: AnalyzeRewardTrendsOutput | null; error: string | null }> {
  try {
    const result = await analyzeRewardTrends(input);
    return { success: true, data: result, error: null };
  } catch (error) {
    console.error('Error in getRewardRecommendations:', error);
    return { success: false, data: null, error: 'Failed to get recommendations. Please try again.' };
  }
}
