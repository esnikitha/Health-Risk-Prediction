import { Router } from 'express';
import { reportController } from '../controllers/reportController.js';

export const reportRoutes = Router();

reportRoutes.post('/email-report', reportController.sendEmailReport);
reportRoutes.get('/dataset/sample', reportController.getSampleDataset);
