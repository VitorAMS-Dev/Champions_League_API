import express, { Application } from 'express';
import clubRoutes from './routes/clubRoutes';
import matchRoutes from './routes/matchRoutes';
import playerRoutes from './routes/playerRoutes';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';

export function buildApp(): Application {
  const app = express();

  app.use(express.json());

  app.use('/api', clubRoutes);
  app.use('/api', matchRoutes);
  app.use('/api', playerRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
