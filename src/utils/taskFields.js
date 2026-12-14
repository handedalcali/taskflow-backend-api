const { randomUUID } = require('node:crypto');

const STATUSES = ['pending', 'in-progress', 'completed'];
const PRIORITIES = ['low', 'medium', 'high'];
const TEXT_FIELDS = ['title', 'description', 'assignee', 'project'];
const EDITABLE_FIELDS = [...TEXT_FIELDS, 'status', 'priority'];

function validateTaskInput(body, { creating = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Istek govdesi bir JSON nesnesi olmalidir.';
  }
  if (creating && (typeof body.title !== 'string' || !body.title.trim())) {
    return 'title alani bos olmayan bir metin olmalidir.';
  }
  if (!creating && Object.keys(body).length === 0) {
    return 'Guncellenecek en az bir alan gonderilmelidir.';
  }
  const unknown = Object.keys(body).filter((key) => !EDITABLE_FIELDS.includes(key));
  if (unknown.length) {
    return `Bilinmeyen alan(lar): ${unknown.join(', ')}.`;
  }
  for (const key of TEXT_FIELDS) {
    if (key in body && (typeof body[key] !== 'string' || (key === 'title' && !body[key].trim()))) {
      return `${key} alani ${key === 'title' ? 'bos olmayan ' : ''}metin olmalidir.`;
    }
  }
  if ('status' in body && !STATUSES.includes(body.status)) {
    return `status su degerlerden biri olmalidir: ${STATUSES.join(', ')}.`;
  }
  if ('priority' in body && !PRIORITIES.includes(body.priority)) {
    return `priority su degerlerden biri olmalidir: ${PRIORITIES.join(', ')}.`;
  }
  return null;
}

function sanitize(body) {
  const result = {};
  for (const key of EDITABLE_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, key)) {
      result[key] = TEXT_FIELDS.includes(key) ? body[key].trim() : body[key];
    }
  }
  return result;
}

function createTask(body) {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    title: body.title.trim(),
    description: (body.description || '').trim(),
    assignee: (body.assignee || '').trim(),
    project: (body.project || '').trim(),
    status: body.status || 'pending',
    priority: body.priority || 'medium',
    createdAt: now,
    updatedAt: now
  };
}
module.exports = { validateTaskInput, sanitize, createTask, STATUSES, PRIORITIES };
