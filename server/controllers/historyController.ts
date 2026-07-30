import { Response } from 'express';
import { databaseRepository } from '../repositories/databaseRepository.js';
import { AuthenticatedRequest } from '../middleware/authMiddleware.js';

export const historyController = {
  getHistory: (req: AuthenticatedRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      let history = [];
      if (userId) {
        history = databaseRepository.getPredictionsByUser(userId);
      } else {
        history = databaseRepository.getAllPredictions();
      }
      res.json(history);
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Failed to fetch history.' });
    }
  },

  getPredictionById: (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.params;
      const prediction = databaseRepository.getPredictionById(id);
      if (!prediction) {
        return res.status(404).json({ error: 'Prediction not found.' });
      }
      res.json(prediction);
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Failed to fetch prediction.' });
    }
  }
};
