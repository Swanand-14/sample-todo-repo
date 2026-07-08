// src/services/todoService.js
//
// Business logic for Todo CRUD operations. All database access for
// todos is funneled through this layer, on top of the shared Prisma client.

const prisma = require('../config/prismaClient');

async function listTodos({ completed } = {}) {
  const where = typeof completed === 'boolean' ? { completed } : {};
  return prisma.todo.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });
}

async function getTodoById(id) {
  return prisma.todo.findUnique({ where: { id } });
}

async function createTodo(data) {
  return prisma.todo.create({ data });
}

async function updateTodo(id, data) {
  const existing = await prisma.todo.findUnique({ where: { id } });
  if (!existing) return null;

  return prisma.todo.update({
    where: { id },
    data,
  });
}

async function deleteTodo(id) {
  const existing = await prisma.todo.findUnique({ where: { id } });
  if (!existing) return null;

  await prisma.todo.delete({ where: { id } });
  return existing;
}

module.exports = {
  listTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};
