import { db } from '../database.js';
import { User, PredictionResult, HealthProfileInput } from '../../src/types.js';

export const databaseRepository = {
  // User methods
  createUser: (user: User, passwordHash: string) => db.createUser(user, passwordHash),
  getUserByEmail: (email: string) => db.getUserByEmail(email),
  getUserById: (id: string) => db.getUserById(id),

  // Prediction methods
  savePrediction: (prediction: PredictionResult) => db.savePrediction(prediction),
  getPredictionsByUser: (userId: string) => db.getPredictionsByUser(userId),
  getAllPredictions: () => db.getAllPredictions(),
  getPredictionById: (id: string) => db.getPredictionById(id),

  // Profile methods
  saveProfile: (userId: string, data: HealthProfileInput) => db.saveProfile(userId, data),
};
