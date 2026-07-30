import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

import { authMiddleware } from './server/middleware/authMiddleware.js';
import { rateLimitMiddleware, errorMiddleware } from './server/middleware/rateLimitMiddleware.js';

import { authRoutes } from './server/routes/authRoutes.js';
import { predictRoutes } from './server/routes/predictRoutes.js';
import { historyRoutes } from './server/routes/historyRoutes.js';
import { reportRoutes } from './server/routes/reportRoutes.js';

const PORT = 3000;

async function startServer() {
  const app = express();

  // Security & standard middlewares
  app.use(express.json());
  app.use(rateLimitMiddleware);
  app.use(authMiddleware);

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // API Routes
  app.use('/api', authRoutes);
  app.use('/api/predict', predictRoutes);
  app.use('/api/benchmarks', predictRoutes); // Alias for compatibility
  app.use('/api/history', historyRoutes);
  app.use('/api', reportRoutes);

  // Global Error Handler
  app.use(errorMiddleware);

  // Vite development middleware or static production serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SERVER] Health Risk System running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
