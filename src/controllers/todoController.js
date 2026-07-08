// src/controllers/todoController.js
//
// HTTP layer for Todo resources. Translates requests/responses to and
// from the todoService. No authentication or authorization checks occur
// here — this repo has no concept of users.

const todoService = require('../services/todoService');

async function getTodos(req, res, next) {
  try {
    const { completed } = req.query;
    const filter = {};
    if (completed === 'true') filter.completed = true;
    if (completed === 'false') filter.completed = false;

    const todos = await todoService.listTodos(filter);
    res.json({ data: todos });
  } catch (err) {
    next(err);
  }
}

async function getTodo(req, res, next) {
  try {
    const { id } = req.params;
    const todo = await todoService.getTodoById(id);
    if (!todo) {
      return res.status(404).json({ error: 'NotFound', message: `Todo ${id} not found` });
    }
    res.json({ data: todo });
  } catch (err) {
    next(err);
  }
}

async function createTodo(req, res, next) {
  try {
    const todo = await todoService.createTodo(req.body);
    res.status(201).json({ data: todo });
  } catch (err) {
    next(err);
  }
}

async function updateTodo(req, res, next) {
  try {
    const { id } = req.params;
    const todo = await todoService.updateTodo(id, req.body);
    if (!todo) {
      return res.status(404).json({ error: 'NotFound', message: `Todo ${id} not found` });
    }
    res.json({ data: todo });
  } catch (err) {
    next(err);
  }
}

async function deleteTodo(req, res, next) {
  try {
    const { id } = req.params;
    const todo = await todoService.deleteTodo(id);
    if (!todo) {
      return res.status(404).json({ error: 'NotFound', message: `Todo ${id} not found` });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo,
};
