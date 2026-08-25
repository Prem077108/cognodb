import { Router } from 'express';
import { profile, recommendations, skillGaps } from '../controllers/graphController.js';

const router = Router();
router.get('/profile', profile);
router.get('/recommendations', recommendations);
router.get('/skill-gaps', skillGaps);
export default router;
