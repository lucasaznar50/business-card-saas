import { Router } from 'express';
import authRoutes from './auth.routes';
import cardsRoutes from './cards.routes';
import foldersRoutes from './folders.routes';
import searchRoutes from './search.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/cards', cardsRoutes);
router.use('/folders', foldersRoutes);
router.use('/search', searchRoutes);

export default router;

