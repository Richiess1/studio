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
  studentRequest: z.string().describe('La solicitud de tutoría del estudiante.'),
  subject: z.string().describe('La asignatura para la que se solicita la tutoría.'),
  tutorAvailability: z.string().describe('La disponibilidad de los tutores.'),
  studentReviews: z.string().describe('Reseñas de los estudiantes sobre los tutores.'),
});
export type AutomatedTutorMatchingInput = z.infer<typeof AutomatedTutorMatchingInputSchema>;

const AutomatedTutorMatchingOutputSchema = z.object({
  suggestedTutors: z.array(z.string()).describe('Una lista de tutores sugeridos basada en la solicitud del estudiante.'),
});
export type AutomatedTutorMatchingOutput = z.infer<typeof AutomatedTutorMatchingOutputSchema>;

export async function automatedTutorMatching(input: AutomatedTutorMatchingInput): Promise<AutomatedTutorMatchingOutput> {
  return automatedTutorMatchingFlow(input);
}

const suggestTutorsPrompt = ai.definePrompt({
  name: 'suggestTutorsPrompt',
  input: {schema: AutomatedTutorMatchingInputSchema},
  output: {schema: AutomatedTutorMatchingOutputSchema},
  prompt: `Eres un asistente de IA que ayuda a emparejar estudiantes con tutores adecuados. Analiza la solicitud del estudiante, considerando la materia, la disponibilidad del tutor y las reseñas de los estudiantes sobre los tutores para sugerir los mejores tutores para el estudiante.

Solicitud del estudiante: {{{studentRequest}}}
Asignatura: {{{subject}}}
Disponibilidad del tutor: {{{tutorAvailability}}}
Reseñas de los estudiantes: {{{studentReviews}}}

Basado en esta información, sugiere una lista de tutores que serían una buena opción para el estudiante.`,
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
