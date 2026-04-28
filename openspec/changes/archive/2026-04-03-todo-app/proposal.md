## Why

A simple todo application is needed to demonstrate the OpenSpec + FissionAI workflow using a React frontend and Node.js/Express backend. This serves as a hands-on learning example for structured AI-assisted development.

## What Changes

- Introduce a new full-stack todo application from scratch
- React frontend with a clean UI for managing todos
- Node.js + Express REST API backend
- In-memory data store (no database required for simplicity)
- Full CRUD: add, complete/uncomplete, and delete todos

## Capabilities

### New Capabilities

- `todo-list`: Display all todos with their completion status
- `add-todo`: Add a new todo item via an input form
- `complete-todo`: Toggle a todo item's completed state
- `delete-todo`: Remove a todo item permanently

### Modified Capabilities

## Impact

- New project: `todo-app/` with two sub-packages — `client/` (React) and `server/` (Express)
- REST API endpoints: `GET /todos`, `POST /todos`, `PATCH /todos/:id`, `DELETE /todos/:id`
- Dependencies: React, Vite (frontend), Express, cors, nodemon (backend)
