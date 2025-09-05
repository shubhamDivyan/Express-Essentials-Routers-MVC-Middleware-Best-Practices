const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todo.controller')

router.get('/',todoController.getAllTodos);
router.post('/',todoController.addTodo);
router.get('/search',todoController.searchTodos);
router.put('/:id',todoController.updateTodo);
router.delete('/:id',todoController.deleteTodo)

module.exports = router;