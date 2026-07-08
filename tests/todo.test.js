// tests/todo.test.js
//
// Integration-style tests for the Todo CRUD API. The Prisma client is
// mocked so tests run without a real database. No auth flows are
// tested here because this repository does not implement any.

jest.mock('../src/config/prismaClient', () => ({
  todo: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
}));

const request = require('supertest');
const app = require('../src/app');
const prisma = require('../src/config/prismaClient');

describe('Todo API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/todos', () => {
    it('returns a list of todos', async () => {
      prisma.todo.findMany.mockResolvedValue([
        { id: 1, title: 'Buy milk', completed: false },
      ]);

      const res = await request(app).get('/api/todos');

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].title).toBe('Buy milk');
    });
  });

  describe('POST /api/todos', () => {
    it('creates a todo with a valid payload', async () => {
      prisma.todo.create.mockResolvedValue({
        id: 2,
        title: 'Write tests',
        completed: false,
      });

      const res = await request(app)
        .post('/api/todos')
        .send({ title: 'Write tests' });

      expect(res.status).toBe(201);
      expect(res.body.data.title).toBe('Write tests');
      expect(prisma.todo.create).toHaveBeenCalledWith({
        data: expect.objectContaining({ title: 'Write tests' }),
      });
    });

    it('rejects a payload without a title', async () => {
      const res = await request(app).post('/api/todos').send({});

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('ValidationError');
      expect(prisma.todo.create).not.toHaveBeenCalled();
    });
  });

  describe('GET /api/todos/:id', () => {
    it('returns 404 when the todo does not exist', async () => {
      prisma.todo.findUnique.mockResolvedValue(null);

      const res = await request(app).get('/api/todos/999');

      expect(res.status).toBe(404);
      expect(res.body.error).toBe('NotFound');
    });
  });

  describe('PATCH /api/todos/:id', () => {
    it('updates an existing todo', async () => {
      prisma.todo.findUnique.mockResolvedValue({ id: 1, title: 'Old' });
      prisma.todo.update.mockResolvedValue({ id: 1, title: 'New', completed: true });

      const res = await request(app)
        .patch('/api/todos/1')
        .send({ title: 'New', completed: true });

      expect(res.status).toBe(200);
      expect(res.body.data.completed).toBe(true);
    });
  });

  describe('DELETE /api/todos/:id', () => {
    it('deletes an existing todo', async () => {
      prisma.todo.findUnique.mockResolvedValue({ id: 1, title: 'Old' });
      prisma.todo.delete.mockResolvedValue({ id: 1, title: 'Old' });

      const res = await request(app).delete('/api/todos/1');

      expect(res.status).toBe(204);
    });
  });
});
