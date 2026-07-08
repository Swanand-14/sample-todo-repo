// src/validators/todoValidator.js
//
// Request validation for Todo endpoints using Zod. No auth-related
// validation lives here — only shape/type checks for todo payloads.

const { z } = require('zod');

const createTodoSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().max(1000).optional(),
  completed: z.boolean().optional().default(false),
});

const updateTodoSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(1000).optional(),
  completed: z.boolean().optional(),
});

const todoIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        error: 'ValidationError',
        details: result.error.flatten(),
      });
    }
    req.body = result.data;
    next();
  };
}

function validateParams(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
      return res.status(400).json({
        error: 'ValidationError',
        details: result.error.flatten(),
      });
    }
    req.params = result.data;
    next();
  };
}

module.exports = {
  createTodoSchema,
  updateTodoSchema,
  todoIdParamSchema,
  validateBody,
  validateParams,
};
