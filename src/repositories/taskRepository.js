const fs = require('node:fs');
const path = require('node:path');

// Bu proje, 5 gunluk zorunlu kapsama uygun olarak basit JSON dosyasi kullanir.
class TaskRepository {
  constructor(filePath = path.join(__dirname, '../../data/tasks.json')) {
    this.filePath = filePath;
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, '[]\n', 'utf8');
  }

  findAll() {
    const tasks = JSON.parse(fs.readFileSync(this.filePath, 'utf8'));
    if (!Array.isArray(tasks)) throw new Error('Gorev dosyasi dizi formatinda olmali.');
    return tasks;
  }

  findById(id) { return this.findAll().find((task) => task.id === id) || null; }

  saveAll(tasks) {
    // Gecici dosya + rename, yari yazilmis JSON dosyasi riskini azaltir.
    const tmp = `${this.filePath}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, `${JSON.stringify(tasks, null, 2)}\n`, 'utf8');
    fs.renameSync(tmp, this.filePath);
  }

  insert(task) {
    const tasks = this.findAll();
    tasks.push(task);
    this.saveAll(tasks);
    return task;
  }

  update(id, values) {
    const tasks = this.findAll();
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) return null;
    const updated = { ...tasks[index], ...values, updatedAt: new Date().toISOString() };
    tasks[index] = updated;
    this.saveAll(tasks);
    return updated;
  }

  delete(id) {
    const tasks = this.findAll();
    const next = tasks.filter((task) => task.id !== id);
    if (next.length === tasks.length) return false;
    this.saveAll(next);
    return true;
  }
}

module.exports = { TaskRepository };
