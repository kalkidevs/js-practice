// index.js

// 1. Import necessary packages
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config(); // Load environment variables from .env file

// 2. Initialize Express App
const app = express();
const PORT = process.env.PORT || 3000; // Use port from environment or default to 3000

// 3. Middleware
app.use(express.json()); // This allows our app to accept JSON data in requests

// 4. Connect to MongoDB
const mongoURI = process.env.MONGODB_URI;
mongoose.connect(mongoURI)
  .then(() => console.log('Successfully connected to MongoDB!'))
  .catch(err => console.error('Connection error:', err));

// 5. Define a Mongoose Schema and Model
// The schema is the structure of our data
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
});

// The model is the interface we use to interact with the 'todos' collection in the DB
const Todo = mongoose.model('Todo', todoSchema);

// 6. Define API Routes (Endpoints)

// Welcome route
app.get('/', (req, res) => {
  res.send('Welcome to the To-Do API!');
});

// GET all todos
app.get('/todos', async (req, res) => {
  try {
    const todos = await Todo.find(); // Find all documents in the Todo collection
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching todos' });
  }
});

// POST a new todo
app.post('/todos', async (req, res) => {
  // Create a new Todo instance with the data from the request body
  const newTodo = new Todo({
    title: req.body.title,
  });

  try {
    const savedTodo = await newTodo.save(); // Save the new todo to the database
    res.status(201).json(savedTodo);
  } catch (error) {
    res.status(400).json({ message: 'Error creating todo' });
  }
});

// 7. Start the Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});