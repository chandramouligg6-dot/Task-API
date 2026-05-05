// Import express
const express = require('express');
const app = express();

// Import tasks route
const taskRoutes = require('./routes/tasks');

// Lets Express read JSON from request body
app.use(express.json());

// All task routes will start with /api/tasks
app.use('/api/tasks', taskRoutes);

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});