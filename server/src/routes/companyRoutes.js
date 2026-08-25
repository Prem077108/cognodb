import { Router } from 'express';
import { search } from '../controllers/companyController.js';

const router = Router();
router.get('/companies', search);
export default router;
