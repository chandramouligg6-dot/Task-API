const express = require('express');
const router = express.Router();

// Import the controller
const taskController = require('../controllers/taskController');

// Map each route to its controller function
router.get('/', taskController.getAllTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', taskController.createTask);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;