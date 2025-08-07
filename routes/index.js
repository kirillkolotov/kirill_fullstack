import { Router } from 'express';
import movieRouter from './movie.routes.js'; // Import the specific router for movies

const router = Router();

// All routes related to movies will be handled by movieRouter
// e.g., /api/movies
router.use('/movies', movieRouter);

export default router;