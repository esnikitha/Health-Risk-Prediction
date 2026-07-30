import { predictDiseaseRisk, getModelBenchmarks, calculateBMI } from '../ml_engine.js';
import { HealthProfileInput, DiseaseType, ModelType, PredictionResult } from '../../src/types.js';

export const mlService = {
  predict: (input: HealthProfileInput, disease: DiseaseType, model: ModelType, userId?: string): PredictionResult => {
    return predictDiseaseRisk(input, disease, model, userId);
  },

  getBenchmarks: (disease: DiseaseType) => {
    return getModelBenchmarks(disease);
  },

  calculateBmiMetric: (weightKg: number, heightCm: number) => {
    return calculateBMI(weightKg, heightCm);
  }
};
