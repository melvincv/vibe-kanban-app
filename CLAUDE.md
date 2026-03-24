
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-stack Kanban board application for project management. It allows users to create boards, columns, and tasks with drag-and-drop functionality.

## Tech Stack

- **Frontend**: React 18, Vite, @dnd-kit (drag-and-drop)
- **Backend**: Python FastAPI, SQLAlchemy ORM
- **Database**: SQLite (`backend/kanban.db`)

## Common Commands

### Backend

```bash
cd backend
pip install -r requirements.txt
python main.py
```

API runs at `http://localhost:8000`

### Frontend

```bash
cd frontend
npm install
npm run dev     # Development (http://localhost:5173)
npm run build   # Production build
npm run preview # Preview production build
```

## Architecture

### Backend (`backend/`)

- `main.py` - FastAPI application with all REST endpoints for boards, columns, and tasks
- `models.py` - SQLAlchemy models: `Board`, `BoardColumn`, `Task`
- `database.py` - Database configuration and session management
- `schemas.py` - Pydantic request/response schemas

Database is SQLite with auto-creation on server start.

### Frontend (`frontend/src/`)

- `App.jsx` - Main React component with drag-and-drop logic
- `api.js` - API client for backend communication
- `components/` - UI components
- `index.css` - Global styles with dark theme

## Key Features

- Board management (create, edit, delete)
- Column management with ordering
- Task management with priority levels (low/medium/high)
- Drag-and-drop tasks between columns and reorder columns
- Dark mode UI with slate color palette

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/api/boards` | List/Create boards |
| GET/PUT/DELETE | `/api/boards/{id}` | Board CRUD |
| POST | `/api/boards/{board_id}/columns` | Create column |
| PUT/DELETE | `/api/columns/{id}` | Column CRUD |
| PATCH | `/api/columns/reorder` | Reorder columns |
| POST | `/api/columns/{column_id}/tasks` | Create task |
| PUT/DELETE | `/api/tasks/{id}` | Task CRUD |
| PATCH | `/api/tasks/{id}/move` | Move task to column/position |
