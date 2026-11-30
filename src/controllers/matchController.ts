import { Request, Response, NextFunction } from 'express';
import { MatchService } from '../services/matchService';

export class MatchController {
  constructor(private readonly service: MatchService) {}

  list = (req: Request, res: Response, next: NextFunction): void => {
    try {
      // ?all=true inclui também partidas agendadas (ainda sem resultado)
      const includeScheduled = req.query.all === 'true';
      const matches = this.service.listMatches(!includeScheduled);
      res.status(200).json({ success: true, count: matches.length, data: matches });
    } catch (error) {
      next(error);
    }
  };
}
