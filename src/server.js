// src/server.js
//
// Entry point. Starts the HTTP server. Kept separate from app.js so
// tests can import the app without binding to a real port.

const app = require('./app');

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`sample-todo-repo listening on port ${PORT}`);
});
