import { Router } from 'express';
import { ClubController } from '../controllers/clubController';
import { ClubService } from '../services/clubService';
import { ClubRepository } from '../repositories/clubRepository';

const router = Router();
const controller = new ClubController(new ClubService(new ClubRepository()));

// GET /api/clubs?group=A
router.get('/clubs', controller.list);

export default router;
