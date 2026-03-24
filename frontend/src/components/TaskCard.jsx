import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function TaskCard({ task, onEdit, onDelete }) {
  const {
    attributes,
    listeners,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: task.id,
    data: { type: 'task' }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const priorityClass = `priority-${task.priority}`;

  return (
    <div
      ref={setActivatorNodeRef}
      className={`task-card ${isDragging ? 'dragging' : ''}`}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onEdit}
    >
      <div className="task-card-header">
        <span className="task-title">{task.title}</span>
        <span className={`priority-badge ${priorityClass}`}>{task.priority}</span>
      </div>
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
        <button
          className="icon-btn danger"
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          style={{ opacity: 0.6 }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
