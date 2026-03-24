# Kanban Board - Build & Run Instructions

## Prerequisites

- Node.js 18+ (for frontend)
- Python 3.8+ with pip (for backend)

---

## Backend

### Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Run the Server

```bash
cd backend
python3 main.py
sudo apt install python3-fastapi python3-sqlalchemy
```

The API will be available at `http://localhost:8000`

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/boards` | List all boards |
| POST | `/api/boards` | Create a board |
| GET | `/api/boards/{id}` | Get board with columns and tasks |
| PUT | `/api/boards/{id}` | Update board |
| DELETE | `/api/boards/{id}` | Delete board |
| POST | `/api/boards/{board_id}/columns` | Create column |
| PUT | `/api/columns/{id}` | Update column |
| DELETE | `/api/columns/{id}` | Delete column |
| PATCH | `/api/columns/reorder` | Reorder columns |
| POST | `/api/columns/{column_id}/tasks` | Create task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |
| PATCH | `/api/tasks/{id}/move` | Move task |

---

## Frontend

### Install Dependencies

```bash
cd frontend
npm install
```

### Development Mode

```bash
npm run dev
```

Opens at `http://localhost:5173` with hot-reload.

### Production Build

```bash
npm run build
```

Built files output to `frontend/dist/`.

### Preview Production Build

```bash
npm run preview
```

---

## Quick Start (Full Stack)

1. **Start backend** (terminal 1):
   ```bash
   cd backend
   pip install -r requirements.txt
   python main.py
   ```

2. **Start frontend** (terminal 2):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.

---

## Tech Stack

- **Frontend**: React 18, Vite 5, @dnd-kit (drag-and-drop)
- **Backend**: Python FastAPI, SQLAlchemy, SQLite
- **Database**: SQLite (`backend/kanban.db`)
