// Import the express module
import express from 'express';

// Create an Express application
const app = express();

// Define the port
const PORT = 8000;

// Use JSON middleware
app.use(express.json());

// Define a root GET route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Express server!' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});