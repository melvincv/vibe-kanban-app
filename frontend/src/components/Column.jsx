import { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import TaskCard from './TaskCard';

function Column({ column, activeId, onUpdateColumn, onDeleteColumn, onCreateTask, onEditTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(column.name);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: `column-${column.id}`,
    data: { type: 'column', columnId: column.id }
  });

  const {
    attributes,
    listeners,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: column.id,
    data: { type: 'column' }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSaveName = () => {
    if (name.trim()) {
      onUpdateColumn(column.id, name.trim());
      setIsEditing(false);
    }
  };

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onCreateTask(column.id, { title: newTaskTitle.trim(), priority: 'medium' });
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  return (
    <div
      ref={(node) => {
        setDroppableRef(node);
        setActivatorNodeRef(node);
      }}
      className={`column ${isOver ? 'dragging-over' : ''}`}
      style={style}
    >
      <div className="column-header">
        {isEditing ? (
          <input
            type="text"
            className="column-name-input"
            value={name}
            onChange={e => setName(e.target.value)}
            onBlur={handleSaveName}
            onKeyDown={e => { if (e.key === 'Enter') handleSaveName(); if (e.key === 'Escape') setIsEditing(false); }}
            autoFocus
          />
        ) : (
          <span
            className="column-name"
            {...attributes}
            {...listeners}
            style={{ cursor: 'grab' }}
          >
            {column.name}
          </span>
        )}
        <div className="column-actions">
          <button className="icon-btn" onClick={() => setShowAddTask(true)}>+</button>
          <button className="icon-btn" onClick={() => setIsEditing(true)}>✎</button>
          <button className="icon-btn danger" onClick={() => onDeleteColumn(column.id)}>✕</button>
        </div>
      </div>

      <SortableContext items={column.tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div className="column-cards">
          {column.tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={() => onEditTask(task)}
              onDelete={() => onDeleteTask(task.id)}
            />
          ))}
        </div>
      </SortableContext>

      {showAddTask ? (
        <div style={{ padding: '12px' }}>
          <input
            type="text"
            value={newTaskTitle}
            onChange={e => setNewTaskTitle(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleAddTask(); if (e.key === 'Escape') { setShowAddTask(false); setNewTaskTitle(''); } }}
            placeholder="Task title..."
            autoFocus
            style={{
              width: '100%',
              background: 'var(--bg)',
              border: '1px solid var(--primary)',
              color: 'var(--text-primary)',
              padding: '10px 12px',
              borderRadius: '8px',
              fontSize: '0.9rem',
              marginBottom: '8px'
            }}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-primary" onClick={handleAddTask} style={{ flex: 1, padding: '8px', fontSize: '0.8rem' }}>Add</button>
            <button className="btn btn-secondary" onClick={() => { setShowAddTask(false); setNewTaskTitle(''); }} style={{ flex: 1, padding: '8px', fontSize: '0.8rem' }}>Cancel</button>
          </div>
        </div>
      ) : (
        <button className="add-task-btn" onClick={() => setShowAddTask(true)}>
          + Add Task
        </button>
      )}
    </div>
  );
}

export default Column;
