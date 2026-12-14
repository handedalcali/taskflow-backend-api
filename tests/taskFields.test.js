const test = require('node:test');
const assert = require('node:assert/strict');
const { validateTaskInput, sanitize, createTask } = require('../src/utils/taskFields');

test('gecerli gorev olusturma ve varsayilan degerler', () => {
  const body = { title: '  API yaz  ', assignee: 'Ayse' };
  assert.equal(validateTaskInput(body, { creating: true }), null);
  const task = createTask(body);
  assert.equal(task.title, 'API yaz');
  assert.equal(task.status, 'pending');
  assert.equal(task.priority, 'medium');
  assert.ok(task.id);
});

test('eksik baslik ve hatali oncelik reddedilir', () => {
  assert.match(validateTaskInput({}, { creating: true }), /title/);
  assert.match(validateTaskInput({ title: 'Is', priority: 'critical' }, { creating: true }), /priority/);
});

test('guncellemede bilinmeyen alan reddedilir ve metin temizlenir', () => {
  assert.match(validateTaskInput({ invalidField: 3 }), /Bilinmeyen/);
  assert.deepEqual(sanitize({ assignee: '  Mehmet  ', status: 'completed' }),
    { assignee: 'Mehmet', status: 'completed' });
});
