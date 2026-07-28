import express from 'express';
import { suggestCaptions } from '../controllers/aiController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/suggest', auth, suggestCaptions);

export default router;
