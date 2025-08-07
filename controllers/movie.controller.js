import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto'; // Built-in Node.js module to create unique IDs

// Define the path to the JSON database file
const dbPath = path.resolve('./data/db.json');

// --- Helper Functions to read and write to the file ---

async function readDb() {
  const data = await fs.readFile(dbPath, 'utf8');
  return JSON.parse(data);
}

async function writeDb(db) {
  await fs.writeFile(dbPath, JSON.stringify(db, null, 2));
}

// --- Controller Functions ---

export const getAllMovies = async (req, res) => {
  try {
    const db = await readDb();
    res.status(200).json(db.movies);
  } catch (error) {
    res.status(500).json({ message: "Failed to read database." });
  }
};

export const getMovieById = async (req, res) => {
  try {
    const db = await readDb();
    const movie = db.movies.find(m => m.id === req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({ message: "Failed to read database." });
  }
};

export const createMovie = async (req, res) => {
  try {
    const { title, director, year, watched } = req.body;
    if (!title || !director || !year) {
      return res.status(400).json({ message: 'Title, director, and year are required' });
    }

    const db = await readDb();
    const newMovie = {
      id: crypto.randomUUID(), // Generate a unique ID
      title,
      director,
      year,
      watched: watched || false,
      createdAt: new Date().toISOString(),
    };

    db.movies.push(newMovie);
    await writeDb(db);

    res.status(201).json(newMovie);
  } catch (error) {
    res.status(500).json({ message: "Failed to save movie." });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const db = await readDb();
    const movieIndex = db.movies.findIndex(m => m.id === req.params.id);

    if (movieIndex === -1) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const originalMovie = db.movies[movieIndex];
    const updatedMovie = { ...originalMovie, ...req.body };
    db.movies[movieIndex] = updatedMovie;
    
    await writeDb(db);
    res.status(200).json(updatedMovie);
  } catch (error) {
    res.status(500).json({ message: "Failed to update movie." });
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const db = await readDb();
    const initialLength = db.movies.length;
    
    db.movies = db.movies.filter(m => m.id !== req.params.id);

    if (db.movies.length === initialLength) {
        return res.status(404).json({ message: 'Movie not found' });
    }

    await writeDb(db);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Failed to delete movie." });
  }
};