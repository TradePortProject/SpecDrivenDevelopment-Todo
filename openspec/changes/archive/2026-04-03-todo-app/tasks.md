## 1. Project Setup

- [x] 1.1 Initialize `server/` with `npm init` and install express, cors, nodemon, better-sqlite3
- [x] 1.2 Initialize `client/` with Vite React template (`npm create vite@latest`)
- [x] 1.3 Add root `package.json` with scripts to run both client and server
- [x] 1.4 Add `server/todos.db` to `.gitignore`

## 2. Backend — Express API

- [x] 2.1 Create `server/db.js` — open SQLite connection, create `todos` table if not exists
- [x] 2.2 Create `server/index.js` with Express app and CORS enabled on port 3001
- [x] 2.3 Implement `GET /todos` — query all todos from SQLite
- [x] 2.4 Implement `POST /todos` — insert new todo (title, completed=0)
- [x] 2.5 Implement `PATCH /todos/:id` — toggle completed status in SQLite
- [x] 2.6 Implement `DELETE /todos/:id` — delete row by id from SQLite

## 3. Frontend — React App

- [x] 3.1 Clean up Vite boilerplate (App.jsx, App.css, index.css)
- [x] 3.2 Create `TodoForm` component — input + submit button to add a todo
- [x] 3.3 Create `TodoItem` component — checkbox (complete toggle), title, delete button
- [x] 3.4 Create `TodoList` component — renders list of TodoItems or empty state message
- [x] 3.5 Wire up `App.jsx` — fetch todos on mount, pass handlers down

## 4. Frontend — API Integration

- [x] 4.1 Add `api.js` helper with functions: getTodos, addTodo, toggleTodo, deleteTodo
- [x] 4.2 Connect TodoForm submit to `addTodo` API call
- [x] 4.3 Connect checkbox toggle to `toggleTodo` API call
- [x] 4.4 Connect delete button to `deleteTodo` API call

## 5. Styling

- [x] 5.1 Add minimal CSS — clean layout, strikethrough for completed todos, hover states
