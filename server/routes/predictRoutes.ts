import { Router } from 'express';
import { predictController } from '../controllers/predictController.js';

export const predictRoutes = Router();

predictRoutes.post('/', predictController.predict);
predictRoutes.get('/benchmarks', predictController.getBenchmarks);
