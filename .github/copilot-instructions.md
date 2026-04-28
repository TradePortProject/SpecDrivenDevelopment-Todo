---
description: "Workspace instructions for the todo-app monorepo (React frontend + Express backend + OpenSpec docs)."
---

## ✅ Project Summary

- `todo-app` is a fullstack sample with:
  - Frontend: `client/` (React + Vite)
  - Backend: `server/` (Express + SQLite via `better-sqlite3`)
  - OpenSpec docs: `openspec/changes/` and `openspec/specs/`

## 📁 Code Organization

- `client/src/`: UI components, tests, assets
- `client/__tests__/`: frontend Jest/Vitest tests
- `server/`: API entrypoint, DB layer and test suite
- `openspec/changes/archive/`: historical change logs + specs

## 🧰 Build and Run Scripts

Root convenience scripts (runs in relevant subfolder):
- `npm run dev:client` → `client` Vite dev server
- `npm run dev:server` → `server` nodemon API server
- `npm run start:client` → `client` preview build
- `npm run start:server` → `server` production start

Client scripts:
- `npm run dev`, `npm run build`, `npm run preview`, `npm test`, `npm run lint`

Server scripts:
- `npm run dev`, `npm start`, `npm test`

## 🧩 Testing

- Frontend: `client` uses `vitest` and React Testing Library. Primary tests in `client/src/__tests__`.
- Backend: `server` uses `jest` and `supertest`. API tests are in `server/__tests__/api.test.js`.

## 🛠️ Task routing guidance

- UI feature/bugfix: edit `client/src/*`, update `client/__tests__/*`.
- API/DB feature: edit `server/*`, update `server/__tests__/*`.
- Cross-cutting: adjust OpenSpec docs under `openspec/changes/` and `openspec/specs/`.

## 💡 Style & conventions

- Prefer simple, incremental commits with `openspec/changes/` proposal + spec for new behavior.
- Keep latency out of API operations (in-memory SQLite via `better-sqlite3` patterns are fine here).

## 🔗 Link, don’t embed

- Reference existing docs instead of reimplementing major README content.
- Use `client/README.md` for React/Vite linting and compiler notes.

## 🎯 Automation check

When asked to generate code, include:
- changed files list
- test command executed
- endpoints/routes updated, if backend
- UI interactions updated, if frontend
