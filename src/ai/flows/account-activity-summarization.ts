'use server';

/**
 * @fileOverview Provides AI-powered summaries of account activity, highlighting spending patterns and saving trends.
 *
 * - summarizeAccountActivity - A function that generates the account activity summary.
 * - SummarizeAccountActivityInput - The input type for the summarizeAccountActivity function.
 * - SummarizeAccountActivityOutput - The return type for the summarizeAccountActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAccountActivityInputSchema = z.object({
  accountActivity: z
    .string()
    .describe(
      'A detailed record of account transactions, including deposits, withdrawals, and transfers.'
    ),
});
export type SummarizeAccountActivityInput = z.infer<
  typeof SummarizeAccountActivityInputSchema
>;

const SummarizeAccountActivityOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the account activity, highlighting spending patterns and saving trends.'
    ),
});
export type SummarizeAccountActivityOutput = z.infer<
  typeof SummarizeAccountActivityOutputSchema
>;

export async function summarizeAccountActivity(
  input: SummarizeAccountActivityInput
): Promise<SummarizeAccountActivityOutput> {
  return summarizeAccountActivityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAccountActivityPrompt',
  input: {schema: SummarizeAccountActivityInputSchema},
  output: {schema: SummarizeAccountActivityOutputSchema},
  prompt: `You are an AI assistant specializing in financial analysis.

  Given the following account activity, provide a concise summary highlighting spending patterns and saving trends.

  Account Activity:
  {{accountActivity}}
  `,
});

const summarizeAccountActivityFlow = ai.defineFlow(
  {
    name: 'summarizeAccountActivityFlow',
    inputSchema: SummarizeAccountActivityInputSchema,
    outputSchema: SummarizeAccountActivityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
