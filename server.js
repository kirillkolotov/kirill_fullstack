// Import necessary packages
import 'dotenv/config'; // Loads environment variables from .env file
import app from './app.js'; // The main Express application

// Get the port from environment variables, with a fallback
const PORT = process.env.PORT || 8080;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
// Import necessary packages
