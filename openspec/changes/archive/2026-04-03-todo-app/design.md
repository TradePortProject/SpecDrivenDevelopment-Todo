## Context

This is a greenfield full-stack todo application built to demonstrate the OpenSpec + FissionAI AI-assisted development workflow. The stack is React (Vite) for the frontend and Node.js + Express for the backend, with SQLite as the persistent data store.

## Goals / Non-Goals

**Goals:**
- Simple, working todo app with add / complete / delete functionality
- Clean separation between frontend (React) and backend (Express REST API)
- Demonstrate OpenSpec artifact-driven workflow end to end

**Non-Goals:**
- User authentication or multi-user support
- Deployment or production hardening
- Testing suite

## Decisions

### 1. Monorepo with two packages: `client/` and `server/`
- **Why**: Keeps frontend and backend in one repo for simplicity while maintaining clear separation
- **Alternative**: Separate repos — rejected, overkill for a demo

### 2. Vite for React frontend
- **Why**: Fast dev server, minimal config, modern tooling
- **Alternative**: Create React App — deprecated and slower

### 3. SQLite for data store (via `better-sqlite3`)
- **Why**: Persistent across restarts, file-based (no server to run), perfect for a local demo
- **Alternative**: In-memory array — data lost on restart; MongoDB — requires a running server
- **Schema**: single `todos` table with `id` (INTEGER PRIMARY KEY), `title` (TEXT), `completed` (INTEGER 0/1)
- **File**: `server/todos.db` (auto-created on first run)

### 4. REST API (not GraphQL or tRPC)
- **Why**: Simple, universally understood, easy to demonstrate
- **Endpoints**:
  - `GET    /todos`        — list all
  - `POST   /todos`        — create new
  - `PATCH  /todos/:id`    — toggle complete
  - `DELETE /todos/:id`    — delete

### 5. CORS enabled on server
- **Why**: Frontend (port 5173) and backend (port 3001) run on different ports in dev

## Risks / Trade-offs

- [SQLite file committed to repo] → Add `server/todos.db` to `.gitignore`
- [No input validation] → Acceptable for demo scope; real apps should validate

## Migration Plan

N/A — greenfield project.

## Open Questions

None.
