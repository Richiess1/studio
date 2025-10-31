
'use server';

import { automatedTutorMatching, type AutomatedTutorMatchingInput } from '@/ai/flows/automated-tutor-matching';

export async function getTutorSuggestions(input: AutomatedTutorMatchingInput) {
  try {
    const result = await automatedTutorMatching(input);
    return result.suggestedTutors;
  } catch (error) {
    console.error('AI tutor matching failed:', error);
    return [];
  }
}
