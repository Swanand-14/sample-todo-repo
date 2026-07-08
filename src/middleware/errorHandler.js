// src/middleware/errorHandler.js
//
// Generic error-handling middleware for the Express app. Not
// authentication/authorization related — just converts thrown errors
// and Prisma errors into consistent JSON responses.

function notFoundHandler(req, res, next) {
  res.status(404).json({ error: 'NotFound', message: `Route ${req.originalUrl} not found` });
}

function errorHandler(err, req, res, next) {
  console.error(err);

  // Prisma unique constraint violation, etc.
  if (err.code === 'P2002') {
    return res.status(409).json({
      error: 'Conflict',
      message: 'A record with these unique fields already exists',
    });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({
      error: 'NotFound',
      message: 'Record not found',
    });
  }

  const status = err.status || 500;
  res.status(status).json({
    error: err.name || 'InternalServerError',
    message: err.message || 'Something went wrong',
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
