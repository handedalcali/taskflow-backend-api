const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { TaskRepository } = require('../src/repositories/taskRepository');
const { createTask } = require('../src/utils/taskFields');

test('JSON repository ekleme, listeleme, detay, guncelleme ve silme', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'taskflow-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const repository = new TaskRepository(path.join(dir, 'tasks.json'));
  assert.deepEqual(repository.findAll(), []);
  const created = repository.insert(createTask({ title: 'Test gorevi' }));
  assert.equal(repository.findAll().length, 1);
  assert.equal(repository.findById(created.id).title, 'Test gorevi');
  assert.equal(repository.update(created.id, { status: 'completed' }).status, 'completed');
  assert.equal(repository.update('no-such-id', { title: 'x' }), null);
  assert.equal(repository.delete(created.id), true);
  assert.equal(repository.delete(created.id), false);
  assert.deepEqual(repository.findAll(), []);
});
