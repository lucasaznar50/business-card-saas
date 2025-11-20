import { Router } from 'express';
import { searchCards } from '../controllers/search.controller';

const router = Router();

// Prototype mode: No authentication required
router.get('/', searchCards);

export default router;

