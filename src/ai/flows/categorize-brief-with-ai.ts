'use server';
/**
 * @fileOverview This file defines a Genkit flow for automatically tagging briefs based on keywords using AI.
 *
 * The flow takes a brief as input and returns a set of tags.
 *
 * - categorizeBriefWithAI - A function that categorizes a brief and returns suggested tags.
 * - CategorizeBriefInput - The input type for the categorizeBriefWithAI function.
 * - CategorizeBriefOutput - The return type for the categorizeBriefWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeBriefInputSchema = z.object({
  clientName: z.string().describe('The name of the client.'),
  consecutive: z.string().describe('The internal consecutive identifier for the brief.'),
  projectName: z.string().describe('The name of the project.'),
  deadline: z.string().describe('The deadline for the project (YYYY-MM-DD).'),
  format: z.string().describe('The required format for the creative piece.'),
  goal: z.string().describe('The strategic goal of the project.'),
  headline: z.string().describe('The main headline or title.'),
  bodyText: z.string().describe('Detailed information about the project.'),
  cta: z.string().describe('The call to action.'),
  references: z.string().describe('Visual references or links.'),
});
export type CategorizeBriefInput = z.infer<typeof CategorizeBriefInputSchema>;

const CategorizeBriefOutputSchema = z.object({
  tags: z.array(z.string()).describe('A list of tags for categorizing the brief.'),
  sector: z.string().describe('The sector that best describes the client.')
});
export type CategorizeBriefOutput = z.infer<typeof CategorizeBriefOutputSchema>;

export async function categorizeBriefWithAI(input: CategorizeBriefInput): Promise<CategorizeBriefOutput> {
  return categorizeBriefFlow(input);
}

const categorizeBriefPrompt = ai.definePrompt({
  name: 'categorizeBriefPrompt',
  input: {schema: CategorizeBriefInputSchema},
  output: {schema: CategorizeBriefOutputSchema},
  prompt: `You are an expert marketing analyst who is skilled at tagging creative briefs for easy categorization and retrieval.

  Analyze the following brief and generate a list of tags that can be used to categorize it. The tags should be relevant to the content of the brief, the client, and the project goals.
  Also derive the sector which best describes the client.

  Brief Details:
  Client Name: {{{clientName}}}
  Consecutive ID: {{{consecutive}}}
  Project Name: {{{projectName}}}
  Deadline: {{{deadline}}}
  Format: {{{format}}}
  Goal: {{{goal}}}
  Headline: {{{headline}}}
  Body Text: {{{bodyText}}}
  Call to Action: {{{cta}}}
  References: {{{references}}}

  Output the response in JSON format.
  `,
});

const categorizeBriefFlow = ai.defineFlow(
  {
    name: 'categorizeBriefFlow',
    inputSchema: CategorizeBriefInputSchema,
    outputSchema: CategorizeBriefOutputSchema,
  },
  async input => {
    const {output} = await categorizeBriefPrompt(input);
    return output!;
  }
);
