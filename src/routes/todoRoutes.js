// src/routes/todoRoutes.js
//
// CRUD routes for the Todo resource. No auth middleware is attached
// to any route in this repository.

const express = require('express');
const todoController = require('../controllers/todoController');
const {
  createTodoSchema,
  updateTodoSchema,
  todoIdParamSchema,
  validateBody,
  validateParams,
} = require('../validators/todoValidator');

const router = express.Router();

router.get('/', todoController.getTodos);

router.get(
  '/:id',
  validateParams(todoIdParamSchema),
  todoController.getTodo
);

router.post(
  '/',
  validateBody(createTodoSchema),
  todoController.createTodo
);

router.patch(
  '/:id',
  validateParams(todoIdParamSchema),
  validateBody(updateTodoSchema),
  todoController.updateTodo
);

router.delete(
  '/:id',
  validateParams(todoIdParamSchema),
  todoController.deleteTodo
);

module.exports = router;
