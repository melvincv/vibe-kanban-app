# Kanban Board - Project Management App

## Project Overview
- **Type**: Full-stack web application
- **Core Functionality**: A kanban board for managing project tasks across customizable columns with drag-and-drop functionality
- **Target Users**: Project managers, teams, and individuals who want visual task organization

## Tech Stack
- **Frontend**: React 18 + Vite
- **Backend**: Python FastAPI
- **Database**: SQLite with SQLAlchemy ORM
- **Drag & Drop**: @dnd-kit/core

## Feature List

### Backend (FastAPI + SQLite)
- [x] RESTful API for boards, columns, and tasks CRUD
- [x] SQLite database with three tables: boards, columns, tasks
- [x] Column ordering within a board
- [x] Task ordering within a column
- [x] CORS enabled for frontend communication

### Frontend (React)
- [x] Create/edit/delete boards
- [x] Create/edit/delete columns within boards
- [x] Create/edit/delete tasks within columns
- [x] Drag-and-drop tasks between columns
- [x] Drag-and-drop to reorder columns
- [x] Task details: title, description, priority (low/medium/high)
- [x] Visual priority indicators with color coding
- [x] Responsive layout
- [x] Dark mode support

## Data Model

### Board
- id (integer, primary key)
- name (string)
- created_at (datetime)

### Column
- id (integer, primary key)
- board_id (integer, foreign key)
- name (string)
- position (integer)

### Task
- id (integer, primary key)
- column_id (integer, foreign key)
- title (string)
- description (string, nullable)
- priority (enum: low, medium, high)
- position (integer)

## API Endpoints

### Boards
- GET /api/boards - List all boards
- POST /api/boards - Create a board
- GET /api/boards/{id} - Get board with columns and tasks
- PUT /api/boards/{id} - Update board
- DELETE /api/boards/{id} - Delete board

### Columns
- POST /api/boards/{board_id}/columns - Create column
- PUT /api/columns/{id} - Update column
- DELETE /api/columns/{id} - Delete column
- PATCH /api/columns/reorder - Reorder columns

### Tasks
- POST /api/columns/{column_id}/tasks - Create task
- PUT /api/tasks/{id} - Update task
- DELETE /api/tasks/{id} - Delete task
- PATCH /api/tasks/{id}/move - Move task to different column/position

## Visual Design

### Color Palette
- Background: #0f172a (dark slate)
- Surface: #1e293b (slate)
- Primary: #3b82f6 (blue)
- Accent: #8b5cf6 (purple)
- Priority Low: #22c55e (green)
- Priority Medium: #f59e0b (amber)
- Priority High: #ef4444 (red)
- Text Primary: #f8fafc
- Text Secondary: #94a3b8

### Typography
- Font: Inter (Google Fonts)
- Headings: Semi-bold
- Body: Regular

### Layout
- Sidebar with board list (collapsible on mobile)
- Main area with horizontal scrolling columns
- Cards with shadow and rounded corners
- Smooth drag animations
