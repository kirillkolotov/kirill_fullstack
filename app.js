// Import necessary packages
import express from 'express';
import cors from 'cors';
import mainRouter from './routes/index.js'; // Import the main router

// Initialize the Express application (DECLARED ONLY ONCE)
const app = express();

// --- Middlewares ---
// Enable Cross-Origin Resource Sharing for all routes.
app.use(cors());

// Parse incoming requests that have JSON payloads.
app.use(express.json());


// --- Main API Route ---
// For any request starting with '/api', pass it to the 'mainRouter'.
app.use('/api', mainRouter);


// --- Health Check Route ---
// A simple route to check if the server is up and running.
app.get('/', (req, res) => {
  res.send('Movie Watchlist API is running...');
});

// Export the app so it can be used by server.js
export default app;