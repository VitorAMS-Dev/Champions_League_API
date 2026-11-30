import { Request, Response, NextFunction } from 'express';
import { ClubService } from '../services/clubService';

export class ClubController {
  constructor(private readonly service: ClubService) {}

  list = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const group = typeof req.query.group === 'string' ? req.query.group : undefined;
      const clubs = this.service.listClubs(group);
      res.status(200).json({ success: true, count: clubs.length, data: clubs });
    } catch (error) {
      next(error);
    }
  };
}
