# sample-todo-repo

A small, production-style Express + Prisma backend implementing a **Todo CRUD API**.

This repository exists as a **control repository** for testing multi-repository RAG
retrieval. It is intentionally unrelated to authentication, so that a RAG system
filtering by `repo_url` can be verified to correctly scope its answers.

## What's in here

- Express HTTP server (`src/server.js`, `src/app.js`)
- Prisma ORM with a single `Todo` model (`prisma/schema.prisma`)
- Prisma client singleton (`src/config/prismaClient.js`)
- CRUD routes for todos (`src/routes/todoRoutes.js`)
- Todo controller (`src/controllers/todoController.js`)
- Todo service / data-access layer (`src/services/todoService.js`)
- Zod-based request validation (`src/validators/todoValidator.js`)
- Centralized Express error handling (`src/middleware/errorHandler.js`)
- Jest + Supertest tests (`tests/todo.test.js`)
- GitHub Actions CI workflow (`.github/workflows/ci.yml`)

## What is deliberately NOT in here

This repo contains **no authentication or authorization code of any kind**:

- No JWT
- No login or signup endpoints
- No password hashing (bcrypt or otherwise)
- No sessions, cookies, or OAuth
- No auth middleware guarding any route

Every route under `/api/todos` is open and unauthenticated by design.

## API

| Method | Route             | Description          |
|--------|--------------------|-----------------------|
| GET    | `/api/todos`       | List todos (optional `?completed=true|false`) |
| GET    | `/api/todos/:id`   | Get a single todo    |
| POST   | `/api/todos`       | Create a todo         |
| PATCH  | `/api/todos/:id`   | Update a todo         |
| DELETE | `/api/todos/:id`   | Delete a todo         |
| GET    | `/health`          | Health check          |

## Getting started

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev
npm run dev
```

## Testing

```bash
npm test
```

Tests mock the Prisma client, so no real database is required to run the suite.
