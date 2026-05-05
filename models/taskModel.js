// This is our data — acts like a database for now
let tasks = [
  {
    id: 1,
    title: 'Buy groceries',
    description: 'Milk, eggs, bread',
    status: 'pending',
    createdAt: '2026-03-27'
  },
  {
    id: 2,
    title: 'Complete assignment',
    description: 'Build Task API for Super Mentor',
    status: 'in-progress',
    createdAt: '2026-03-27'
  }
];

// Get all tasks
const getAllTasks = () => {
  return tasks;
};

// Get a single task by ID
const getTaskById = (id) => {
  return tasks.find(t => t.id === parseInt(id));
};

// Create a new task
const createTask = (data) => {
  const newTask = {
    id: tasks.length + 1,
    title: data.title,
    description: data.description || '',
    status: data.status || 'pending',
    createdAt: new Date().toISOString().split('T')[0]
  };
  tasks.push(newTask);
  return newTask;
};

// Update an existing task
const updateTask = (id, data) => {
  const task = tasks.find(t => t.id === parseInt(id));
  if (!task) return null;

  task.title = data.title || task.title;
  task.description = data.description || task.description;
  task.status = data.status || task.status;

  return task;
};

// Delete a task
const deleteTask = (id) => {
  const index = tasks.findIndex(t => t.id === parseInt(id));
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
};

// Export all functions so other files can use them
module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};