const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// GET /todos — return all todos
app.get('/todos', (req, res) => {
  const todos = db.prepare('SELECT * FROM todos').all();
  res.json(todos.map(t => ({ ...t, completed: t.completed === 1 })));
});

// POST /todos — create a new todo
app.post('/todos', (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const result = db.prepare('INSERT INTO todos (title, completed) VALUES (?, 0)').run(title.trim());
  const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ ...todo, completed: false });
});

// PATCH /todos/:id — toggle completed status
app.patch('/todos/:id', (req, res) => {
  const { id } = req.params;
  const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
  if (!todo) return res.status(404).json({ error: 'Todo not found' });

  const newCompleted = todo.completed === 1 ? 0 : 1;
  db.prepare('UPDATE todos SET completed = ? WHERE id = ?').run(newCompleted, id);
  res.json({ ...todo, completed: newCompleted === 1 });
});

// DELETE /todos/:id — delete a todo
app.delete('/todos/:id', (req, res) => {
  const { id } = req.params;
  const result = db.prepare('DELETE FROM todos WHERE id = ?').run(id);
  if (result.changes === 0) return res.status(404).json({ error: 'Todo not found' });
  res.status(204).send();
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
