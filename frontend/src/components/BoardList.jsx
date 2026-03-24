import { useState } from 'react';

function BoardList({ boards, currentBoard, onSelectBoard, onCreateBoard, onDeleteBoard, onUpdateBoard }) {
  const [newBoardName, setNewBoardName] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');

  const handleCreate = () => {
    if (newBoardName.trim()) {
      onCreateBoard(newBoardName.trim());
      setNewBoardName('');
      setShowCreate(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleCreate();
    if (e.key === 'Escape') setShowCreate(false);
  };

  const startEdit = (board) => {
    setEditingId(board.id);
    setEditName(board.name);
  };

  const saveEdit = () => {
    if (editName.trim() && editingId) {
      onUpdateBoard(editingId, editName.trim());
      setEditingId(null);
      setEditName('');
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Kanban</h1>
      </div>
      <div className="board-list">
        {boards.map(board => (
          <div
            key={board.id}
            className={`board-item ${currentBoard?.id === board.id ? 'active' : ''}`}
            onClick={() => onSelectBoard(board.id)}
          >
            {editingId === board.id ? (
              <input
                type="text"
                value={editName}
                onChange={e => setEditName(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') saveEdit();
                  if (e.key === 'Escape') setEditingId(null);
                }}
                onBlur={saveEdit}
                autoFocus
                onClick={e => e.stopPropagation()}
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--primary)',
                  color: 'var(--text-primary)',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '0.9rem',
                  width: '140px'
                }}
              />
            ) : (
              <>
                <span className="board-item-name">{board.name}</span>
                <div className="board-item-actions">
                  <button className="icon-btn" onClick={(e) => { e.stopPropagation(); startEdit(board); }}>✎</button>
                  <button className="icon-btn danger" onClick={(e) => { e.stopPropagation(); onDeleteBoard(board.id); }}>✕</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      {showCreate ? (
        <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <input
            type="text"
            value={newBoardName}
            onChange={e => setNewBoardName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Board name..."
            autoFocus
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--primary)',
              color: 'var(--text-primary)',
              padding: '10px 12px',
              borderRadius: '8px',
              fontSize: '0.9rem'
            }}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-primary" onClick={handleCreate} style={{ flex: 1, padding: '8px' }}>Create</button>
            <button className="btn btn-secondary" onClick={() => setShowCreate(false)} style={{ flex: 1, padding: '8px' }}>Cancel</button>
          </div>
        </div>
      ) : (
        <button className="add-board-btn" onClick={() => setShowCreate(true)}>
          + New Board
        </button>
      )}
    </aside>
  );
}

export default BoardList;
