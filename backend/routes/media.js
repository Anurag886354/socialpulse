import express from 'express';
import { uploadMedia, getMedia, deleteMedia } from '../controllers/mediaController.js';
import { upload } from '../middleware/upload.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/upload', auth, upload.single('file'), uploadMedia);
router.get('/:type/:filename', getMedia);
router.delete('/:type/:filename', auth, deleteMedia);

export default router;
