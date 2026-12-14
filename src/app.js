const express = require('express');
const { TaskRepository } = require('./repositories/taskRepository');
const { buildTaskRouter } = require('./routes/taskRoutes');
const { logger } = require('./middleware/logger');

function createApp({ dataFile } = {}) {
  const app = express();
  const repository = new TaskRepository(dataFile);

  app.use(logger);
  app.use(express.json());
  app.get('/', (_req, res) => res.json({ message: 'TASKFLOW API calisiyor', tasksUrl: '/api/tasks' }));
  app.use('/api/tasks', buildTaskRouter(repository));

  app.use((_req, res) => res.status(404).json({ message: 'Endpoint bulunamadi.' }));
  app.use((err, _req, res, _next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({ message: 'Gecersiz JSON.' });
    }
    console.error('Beklenmeyen hata:', err);
    return res.status(500).json({ message: 'Sunucu hatasi.' });
  });
  return app;
}

module.exports = { createApp };
