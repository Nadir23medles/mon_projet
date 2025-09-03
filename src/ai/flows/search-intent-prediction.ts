'use server';

/**
 * @fileOverview Predicts the user's search intent based on their query.
 *
 * - predictSearchIntent - Predicts the search intent from a query.
 * - SearchIntentPredictionInput - The input type for the predictSearchIntent function.
 * - SearchIntentPredictionOutput - The return type for the predictSearchIntent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SearchIntentPredictionInputSchema = z.object({
  query: z.string().describe('The user search query.'),
});
export type SearchIntentPredictionInput = z.infer<
  typeof SearchIntentPredictionInputSchema
>;

const SearchIntentPredictionOutputSchema = z.object({
  predictedIntent: z
    .string()
    .describe('The predicted intent of the user based on the query.'),
  confidence: z
    .number()
    .describe(
      'A confidence score (0-1) indicating the accuracy of the predicted intent.'
    ),
});
export type SearchIntentPredictionOutput = z.infer<
  typeof SearchIntentPredictionOutputSchema
>;

export async function predictSearchIntent(
  input: SearchIntentPredictionInput
): Promise<SearchIntentPredictionOutput> {
  return searchIntentPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'searchIntentPredictionPrompt',
  input: {schema: SearchIntentPredictionInputSchema},
  output: {schema: SearchIntentPredictionOutputSchema},
  prompt: `You are an AI assistant designed to predict the intent of a user's search query for a dermo-cosmetic e-commerce website.

  Analyze the following query and determine the most likely product or category the user is looking for.

  Query: {{{query}}}

  Provide the predicted intent and a confidence score between 0 and 1.

  Format your response as a JSON object:
  {
    "predictedIntent": "<predicted intent>",
    "confidence": <confidence score>
  }`,
});

const searchIntentPredictionFlow = ai.defineFlow(
  {
    name: 'searchIntentPredictionFlow',
    inputSchema: SearchIntentPredictionInputSchema,
    outputSchema: SearchIntentPredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
