const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createApp } = require('../src/app');

test('API uzerinden bes CRUD islemi ve hata kodlari', async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'taskflow-api-'));
  const app = createApp({ dataFile: path.join(dir, 'tasks.json') });
  const server = app.listen(0);
  t.after(() => { server.close(); fs.rmSync(dir, { recursive: true, force: true }); });
  await new Promise((resolve) => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}/api/tasks`;
  const send = (url, method, body) => fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    ...(body ? { body: JSON.stringify(body) } : {})
  });

  const created = await send(base, 'POST', { title: 'API testi', assignee: 'Ece', priority: 'high' });
  assert.equal(created.status, 201);
  const task = await created.json();
  assert.ok(task.id);

  const list = await send(base, 'GET');
  assert.equal(list.status, 200);
  assert.equal((await list.json()).length, 1);

  const detail = await send(`${base}/${task.id}`, 'GET');
  assert.equal(detail.status, 200);
  assert.equal((await detail.json()).title, 'API testi');

  const updated = await send(`${base}/${task.id}`, 'PUT', { status: 'completed' });
  assert.equal(updated.status, 200);
  assert.equal((await updated.json()).status, 'completed');

  const deleted = await send(`${base}/${task.id}`, 'DELETE');
  assert.equal(deleted.status, 204);

  const missing = await send(`${base}/${task.id}`, 'GET');
  assert.equal(missing.status, 404);
  const bad = await send(base, 'POST', { title: '' });
  assert.equal(bad.status, 400);
});
