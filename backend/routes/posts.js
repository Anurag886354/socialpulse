import express from 'express';
import {
  getPosts, getPost, getStats, createPost,
  updatePost, deletePost, publishPost, schedulePost,
} from '../controllers/postController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.use(auth); // All post routes require authentication

router.get('/stats', getStats);
router.get('/', getPosts);
router.get('/:id', getPost);
router.post('/', createPost);
router.put('/:id', updatePost);
router.delete('/:id', deletePost);
router.post('/:id/publish', publishPost);
router.post('/:id/schedule', schedulePost);

export default router;
