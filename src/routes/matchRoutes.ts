import { Router } from 'express';
import { MatchController } from '../controllers/matchController';
import { MatchService } from '../services/matchService';
import { MatchRepository } from '../repositories/matchRepository';
import { ClubRepository } from '../repositories/clubRepository';

const router = Router();
const clubRepository = new ClubRepository();
const controller = new MatchController(new MatchService(new MatchRepository(), clubRepository));

// GET /api/matches?all=true
router.get('/matches', controller.list);

export default router;
