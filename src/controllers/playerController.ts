import { Request, Response, NextFunction } from 'express';
import { PlayerService } from '../services/playerService';
import { AppError } from '../errors/AppError';

export class PlayerController {
  constructor(private readonly service: PlayerService) {}

  topScorers = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const rawLimit = req.query.limit;
      let limit = 10;

      if (typeof rawLimit === 'string') {
        const parsed = Number(rawLimit);
        if (Number.isNaN(parsed) || parsed <= 0) {
          throw new AppError('O parâmetro "limit" deve ser um número inteiro positivo', 400);
        }
        limit = parsed;
      }

      const topScorers = this.service.listTopScorers(limit);
      res.status(200).json({ success: true, count: topScorers.length, data: topScorers });
    } catch (error) {
      next(error);
    }
  };
}
