import { Router } from 'express';
import {
  createFolder,
  getFolders,
  getFolderById,
  updateFolder,
  deleteFolder,
} from '../controllers/folders.controller';

const router = Router();

// Prototype mode: No authentication required

router.post('/', createFolder);
router.get('/', getFolders);
router.get('/:id', getFolderById);
router.put('/:id', updateFolder);
router.delete('/:id', deleteFolder);

export default router;

