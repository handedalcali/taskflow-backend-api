const { createTask, sanitize, validateTaskInput } = require('../utils/taskFields');

function buildTaskController(repository) {
  return {
    list(req, res) { res.status(200).json(repository.findAll()); },

    detail(req, res) {
      const task = repository.findById(req.params.id);
      if (!task) return res.status(404).json({ message: 'Gorev bulunamadi.' });
      return res.status(200).json(task);
    },

    create(req, res) {
      const error = validateTaskInput(req.body, { creating: true });
      if (error) return res.status(400).json({ message: error });
      const created = repository.insert(createTask(req.body));
      return res.status(201).json(created);
    },

    update(req, res) {
      const error = validateTaskInput(req.body);
      if (error) return res.status(400).json({ message: error });
      const updated = repository.update(req.params.id, sanitize(req.body));
      if (!updated) return res.status(404).json({ message: 'Gorev bulunamadi.' });
      return res.status(200).json(updated);
    },

    remove(req, res) {
      const deleted = repository.delete(req.params.id);
      if (!deleted) return res.status(404).json({ message: 'Gorev bulunamadi.' });
      return res.status(204).send();
    }
  };
}

module.exports = { buildTaskController };
