import { Response } from 'express';
import { mlService } from '../services/mlService.js';
import { geminiService } from '../services/geminiService.js';
import { databaseRepository } from '../repositories/databaseRepository.js';
import { validateHealthProfileInput } from '../validators/healthInputSchema.js';
import { AuthenticatedRequest } from '../middleware/authMiddleware.js';
import { HealthProfileInput, DiseaseType, ModelType } from '../../src/types.js';

export const predictController = {
  predict: async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { input, diseaseType = 'heart_disease', modelUsed = 'xgboost' } = req.body;

      const validation = validateHealthProfileInput(input);
      if (!validation.valid) {
        return res.status(400).json({ error: 'Validation failed', details: validation.errors });
      }

      const userId = req.user?.id;
      const prediction = mlService.predict(input as HealthProfileInput, diseaseType as DiseaseType, modelUsed as ModelType, userId);

      // Generate Gemini Clinical AI Narrative
      const narrative = await geminiService.generateNarrative(input as HealthProfileInput, prediction);
      prediction.aiNarrative = narrative;

      // Persist in repository
      databaseRepository.savePrediction(prediction);
      if (userId) {
        databaseRepository.saveProfile(userId, input as HealthProfileInput);
      }

      res.json(prediction);
    } catch (error: any) {
      console.error('Prediction Controller error:', error);
      res.status(500).json({ error: error.message || 'Failed to compute risk prediction.' });
    }
  },

  getBenchmarks: (req: AuthenticatedRequest, res: Response) => {
    try {
      const disease = (req.query.disease as DiseaseType) || 'heart_disease';
      const benchmarks = mlService.getBenchmarks(disease);
      res.json(benchmarks);
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Failed to fetch benchmarks.' });
    }
  }
};
