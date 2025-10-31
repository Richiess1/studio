'use server';
/**
 * @fileOverview An AI agent for automatically matching students with suitable tutors.
 *
 * - automatedTutorMatching - A function that suggests tutors based on student requests.
 * - AutomatedTutorMatchingInput - The input type for the automatedTutorMatching function.
 * - AutomatedTutorMatchingOutput - The return type for the automatedTutorMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomatedTutorMatchingInputSchema = z.object({
  studentRequest: z.string().describe('The student request for tutoring.'),
  subject: z.string().describe('The subject for which tutoring is requested.'),
  tutorAvailability: z.string().describe('The availability of tutors.'),
  studentReviews: z.string().describe('Student reviews of tutors.'),
});
export type AutomatedTutorMatchingInput = z.infer<typeof AutomatedTutorMatchingInputSchema>;

const AutomatedTutorMatchingOutputSchema = z.object({
  suggestedTutors: z.array(z.string()).describe('A list of suggested tutors based on the student request.'),
});
export type AutomatedTutorMatchingOutput = z.infer<typeof AutomatedTutorMatchingOutputSchema>;

export async function automatedTutorMatching(input: AutomatedTutorMatchingInput): Promise<AutomatedTutorMatchingOutput> {
  return automatedTutorMatchingFlow(input);
}

const suggestTutorsPrompt = ai.definePrompt({
  name: 'suggestTutorsPrompt',
  input: {schema: AutomatedTutorMatchingInputSchema},
  output: {schema: AutomatedTutorMatchingOutputSchema},
  prompt: `You are an AI assistant helping to match students with suitable tutors. Analyze the student's request, considering the subject matter, tutor availability, and student reviews of tutors to suggest the best tutors for the student.

Student Request: {{{studentRequest}}}
Subject: {{{subject}}}
Tutor Availability: {{{tutorAvailability}}}
Student Reviews: {{{studentReviews}}}

Based on this information, suggest a list of tutors who would be a good fit for the student.`,
});

const automatedTutorMatchingFlow = ai.defineFlow(
  {
    name: 'automatedTutorMatchingFlow',
    inputSchema: AutomatedTutorMatchingInputSchema,
    outputSchema: AutomatedTutorMatchingOutputSchema,
  },
  async input => {
    const {output} = await suggestTutorsPrompt(input);
    return output!;
  }
);
