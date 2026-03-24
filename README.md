# Kanban Board

A full-stack Kanban board application for project management with drag-and-drop functionality.

## Tech Stack

- **Frontend**: React 18, Vite, @dnd-kit (drag-and-drop)
- **Backend**: Python FastAPI, SQLAlchemy ORM
- **Database**: SQLite
- **Container**: Docker Compose

## Features

- Board management (create, edit, delete)
- Column management with ordering
- Task management with priority levels (low/medium/high)
- Drag-and-drop tasks between columns and reorder columns
- Dark mode UI with slate color palette

## Quick Start

```bash
# Start all services
docker compose up -d --build

# Access the app
# Frontend: http://localhost:5173
# Backend API: http://localhost:8000
```

## Manual Setup

### Backend

```bash
cd backend
pip install -r requirements.txt
python main.py
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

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