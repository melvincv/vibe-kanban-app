import { useState } from 'react';
import Column from './Column';

function KanbanBoard({ board, activeId, onCreateColumn, onUpdateColumn, onDeleteColumn, onCreateTask, onEditTask, onDeleteTask }) {
  const [showAddColumn, setShowAddColumn] = useState(false);
  const [newColumnName, setNewColumnName] = useState('');

  const handleAddColumn = () => {
    if (newColumnName.trim()) {
      onCreateColumn(newColumnName.trim());
      setNewColumnName('');
      setShowAddColumn(false);
    }
  };

  return (
    <>
      <header className="board-header">
        <h2 className="board-title">{board.name}</h2>
      </header>
      <div className="kanban-board">
        {board.columns.map(column => (
          <Column
            key={column.id}
            column={column}
            activeId={activeId}
            onUpdateColumn={onUpdateColumn}
            onDeleteColumn={onDeleteColumn}
            onCreateTask={onCreateTask}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
        {showAddColumn ? (
          <div className="column">
            <div className="column-header">
              <input
                type="text"
                className="column-name-input"
                value={newColumnName}
                onChange={e => setNewColumnName(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleAddColumn();
                  if (e.key === 'Escape') { setShowAddColumn(false); setNewColumnName(''); }
                }}
                placeholder="Column name..."
                autoFocus
              />
              <div className="column-actions">
                <button className="icon-btn" onClick={handleAddColumn}>✓</button>
                <button className="icon-btn" onClick={() => { setShowAddColumn(false); setNewColumnName(''); }}>✕</button>
              </div>
            </div>
          </div>
        ) : (
          <button className="add-column-btn" onClick={() => setShowAddColumn(true)}>
            + Add Column
          </button>
        )}
      </div>
    </>
  );
}

export default KanbanBoard;
