const express = require('express');
const { buildTaskController } = require('../controllers/taskController');

function buildTaskRouter(repository) {
  const router = express.Router();
  const controller = buildTaskController(repository);
  router.post('/', controller.create);
  router.get('/', controller.list);
  router.get('/:id', controller.detail);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}

module.exports = { buildTaskRouter };
