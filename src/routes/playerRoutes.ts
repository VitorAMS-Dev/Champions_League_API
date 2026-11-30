import { Router } from 'express';
import { PlayerController } from '../controllers/playerController';
import { PlayerService } from '../services/playerService';
import { PlayerRepository } from '../repositories/playerRepository';
import { ClubRepository } from '../repositories/clubRepository';

const router = Router();
const controller = new PlayerController(
  new PlayerService(new PlayerRepository(), new ClubRepository()),
);

// GET /api/players/top-scorers?limit=5
router.get('/players/top-scorers', controller.topScorers);

export default router;
