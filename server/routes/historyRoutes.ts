import { Router } from 'express';
import { historyController } from '../controllers/historyController.js';

export const historyRoutes = Router();

historyRoutes.get('/', historyController.getHistory);
historyRoutes.get('/:id', historyController.getPredictionById);
