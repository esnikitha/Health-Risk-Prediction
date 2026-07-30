import { generateClinicalNarrative } from '../gemini.js';
import { HealthProfileInput, PredictionResult } from '../../src/types.js';

export const geminiService = {
  generateNarrative: async (profile: HealthProfileInput, result: PredictionResult): Promise<string> => {
    return await generateClinicalNarrative(profile, result);
  }
};
