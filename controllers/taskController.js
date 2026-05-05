// Import the model — controller talks to model for data
const taskModel = require('../models/taskModel');

// GET all tasks
const getAllTasks = (req, res) => {
  const tasks = taskModel.getAllTasks();
  res.json(tasks);
};

// GET one task by ID
const getTaskById = (req, res) => {
  const task = taskModel.getTaskById(req.params.id);

  // If task not found, send 404
  if (!task) return res.status(404).json({ message: 'Task not found' });

  res.json(task);
};

// POST - Create a new task
const createTask = (req, res) => {
  // Validation — title is required
  if (!req.body.title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  const newTask = taskModel.createTask(req.body);
  res.status(201).json(newTask);
};

// PUT - Update a task
const updateTask = (req, res) => {
  const updatedTask = taskModel.updateTask(req.params.id, req.body);

  if (!updatedTask) return res.status(404).json({ message: 'Task not found' });

  res.json(updatedTask);
};

// DELETE - Delete a task
const deleteTask = (req, res) => {
  const deleted = taskModel.deleteTask(req.params.id);

  if (!deleted) return res.status(404).json({ message: 'Task not found' });

  res.json({ message: 'Task deleted successfully' });
};

// Export all controller functions
module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};