// src/app.js
//
// Express application setup. Exports the app (without starting the
// server) so it can be imported directly in tests via supertest.

const express = require('express');
const todoRoutes = require('./routes/todoRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/todos', todoRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
