'use server';

import { predictSearchIntent, type SearchIntentPredictionOutput } from '@/ai/flows/search-intent-prediction';

export async function getPredictedIntent(query: string): Promise<SearchIntentPredictionOutput | null> {
  if (!query) {
    return null;
  }
  try {
    const result = await predictSearchIntent({ query });
    return result;
  } catch (error) {
    console.error('Error predicting search intent:', error);
    return null;
  }
}
