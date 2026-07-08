// src/config/prismaClient.js
//
// Centralized Prisma client instance. Reused across services to avoid
// exhausting database connections in development (hot-reload safe).

const { PrismaClient } = require('@prisma/client');

let prisma;

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  // Prevent creating a new client on every hot-reload in dev
  if (!global.__prisma) {
    global.__prisma = new PrismaClient({
      log: ['warn', 'error'],
    });
  }
  prisma = global.__prisma;
}

module.exports = prisma;
