const API_BASE = '/api';

export const api = {
  // Boards
  getBoards: () => fetch(`${API_BASE}/boards`).then(r => r.json()),
  createBoard: (data) => fetch(`${API_BASE}/boards`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  getBoard: (id) => fetch(`${API_BASE}/boards/${id}`).then(r => r.json()),
  updateBoard: (id, data) => fetch(`${API_BASE}/boards/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  deleteBoard: (id) => fetch(`${API_BASE}/boards/${id}`, { method: 'DELETE' }).then(r => r.json()),

  // Columns
  createColumn: (boardId, data) => fetch(`${API_BASE}/boards/${boardId}/columns`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  updateColumn: (id, data) => fetch(`${API_BASE}/columns/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  deleteColumn: (id) => fetch(`${API_BASE}/columns/${id}`, { method: 'DELETE' }).then(r => r.json()),
  reorderColumns: (data) => fetch(`${API_BASE}/columns/reorder`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),

  // Tasks
  createTask: (columnId, data) => fetch(`${API_BASE}/columns/${columnId}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  updateTask: (id, data) => fetch(`${API_BASE}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
  deleteTask: (id) => fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE' }).then(r => r.json()),
  moveTask: (id, data) => fetch(`${API_BASE}/tasks/${id}/move`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()),
};
