import { Router } from 'express';
import {
  getAllMovies,
  getMovieById,
  createMovie,
  deleteMovie,
  updateMovie,
} from '../controllers/movie.controller.js';

const movieRouter = Router();

// Route to get all movies and create a new movie
movieRouter.route('/')
  .get(getAllMovies)
  .post(createMovie);

// Route to get, update, and delete a specific movie by its ID
movieRouter.route('/:id')
  .get(getMovieById)
  .put(updateMovie)
  .delete(deleteMovie);

export default movieRouter;