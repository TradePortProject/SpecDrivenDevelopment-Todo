const request = require('supertest');
const Database = require('better-sqlite3');

// Use an in-memory DB for tests — patch before requiring app
// Variable must be prefixed with 'mock' for jest.mock factory scope rules
const mockDb = new Database(':memory:');
mockDb.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    title     TEXT    NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0
  )
`);
jest.mock('../db', () => mockDb);

const app = require('../index');

beforeEach(() => {
  mockDb.exec('DELETE FROM todos');
});

describe('GET /todos', () => {
  it('returns empty array when no todos', async () => {
    const res = await request(app).get('/todos');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('returns all todos', async () => {
    mockDb.prepare("INSERT INTO todos (title, completed) VALUES ('Test', 0)").run();
    const res = await request(app).get('/todos');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0]).toMatchObject({ title: 'Test', completed: false });
  });
});

describe('POST /todos', () => {
  it('creates a new todo', async () => {
    const res = await request(app)
      .post('/todos')
      .send({ title: 'Buy milk' });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ title: 'Buy milk', completed: false });
    expect(res.body.id).toBeDefined();
  });

  it('returns 400 for empty title', async () => {
    const res = await request(app)
      .post('/todos')
      .send({ title: '' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Title is required');
  });

  it('returns 400 for whitespace-only title', async () => {
    const res = await request(app)
      .post('/todos')
      .send({ title: '   ' });
    expect(res.status).toBe(400);
  });
});

describe('PATCH /todos/:id', () => {
  it('toggles todo to completed', async () => {
    const { lastInsertRowid } = mockDb
      .prepare("INSERT INTO todos (title, completed) VALUES ('Task', 0)")
      .run();
    const res = await request(app).patch(`/todos/${lastInsertRowid}`);
    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  it('toggles todo back to incomplete', async () => {
    const { lastInsertRowid } = mockDb
      .prepare("INSERT INTO todos (title, completed) VALUES ('Task', 1)")
      .run();
    const res = await request(app).patch(`/todos/${lastInsertRowid}`);
    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(false);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).patch('/todos/9999');
    expect(res.status).toBe(404);
  });
});

describe('DELETE /todos/:id', () => {
  it('deletes a todo', async () => {
    const { lastInsertRowid } = mockDb
      .prepare("INSERT INTO todos (title, completed) VALUES ('Task', 0)")
      .run();
    const res = await request(app).delete(`/todos/${lastInsertRowid}`);
    expect(res.status).toBe(204);
    const row = mockDb.prepare('SELECT * FROM todos WHERE id = ?').get(lastInsertRowid);
    expect(row).toBeUndefined();
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).delete('/todos/9999');
    expect(res.status).toBe(404);
  });
});
