import { useState, useEffect, useCallback } from 'react';
import { DndContext, DragOverlay, rectIntersection, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { api } from './api';
import BoardList from './components/BoardList';
import KanbanBoard from './components/KanbanBoard';
import TaskModal from './components/TaskModal';

function App() {
  const [boards, setBoards] = useState([]);
  const [currentBoard, setCurrentBoard] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [activeType, setActiveType] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const loadBoards = useCallback(async () => {
    const data = await api.getBoards();
    setBoards(data);
    if (data.length > 0 && !currentBoard) {
      loadBoard(data[0].id);
    }
  }, []);

  const loadBoard = async (id) => {
    const board = await api.getBoard(id);
    setCurrentBoard(board);
  };

  useEffect(() => {
    loadBoards();
  }, []);

  const handleCreateBoard = async (name) => {
    const board = await api.createBoard({ name });
    setBoards(prev => [board, ...prev]);
    loadBoard(board.id);
  };

  const handleDeleteBoard = async (id) => {
    await api.deleteBoard(id);
    setBoards(prev => prev.filter(b => b.id !== id));
    if (currentBoard?.id === id) {
      const remaining = boards.filter(b => b.id !== id);
      if (remaining.length > 0) {
        loadBoard(remaining[0].id);
      } else {
        setCurrentBoard(null);
      }
    }
  };

  const handleUpdateBoard = async (id, name) => {
    await api.updateBoard(id, { name });
    setBoards(prev => prev.map(b => b.id === id ? { ...b, name } : b));
    if (currentBoard?.id === id) {
      setCurrentBoard(prev => ({ ...prev, name }));
    }
  };

  const handleCreateColumn = async (name) => {
    const column = await api.createColumn(currentBoard.id, { name });
    setCurrentBoard(prev => ({
      ...prev,
      columns: [...prev.columns, { ...column, tasks: [] }]
    }));
  };

  const handleUpdateColumn = async (id, name) => {
    await api.updateColumn(id, { name });
    setCurrentBoard(prev => ({
      ...prev,
      columns: prev.columns.map(c => c.id === id ? { ...c, name } : c)
    }));
  };

  const handleDeleteColumn = async (id) => {
    await api.deleteColumn(id);
    setCurrentBoard(prev => ({
      ...prev,
      columns: prev.columns.filter(c => c.id !== id)
    }));
  };

  const handleReorderColumns = async (newColumns) => {
    setCurrentBoard(prev => ({ ...prev, columns: newColumns }));
    const reorderData = newColumns.map((col, idx) => ({ column_id: col.id, position: idx }));
    await api.reorderColumns(reorderData);
  };

  const handleCreateTask = async (columnId, data) => {
    const task = await api.createTask(columnId, data);
    setCurrentBoard(prev => ({
      ...prev,
      columns: prev.columns.map(c =>
        c.id === columnId ? { ...c, tasks: [...c.tasks, task] } : c
      )
    }));
  };

  const handleUpdateTask = async (id, data) => {
    const task = await api.updateTask(id, data);
    setCurrentBoard(prev => ({
      ...prev,
      columns: prev.columns.map(c => ({
        ...c,
        tasks: c.tasks.map(t => t.id === id ? task : t)
      }))
    }));
    setEditingTask(null);
    setShowTaskModal(false);
  };

  const handleDeleteTask = async (id) => {
    await api.deleteTask(id);
    setCurrentBoard(prev => ({
      ...prev,
      columns: prev.columns.map(c => ({
        ...c,
        tasks: c.tasks.filter(t => t.id !== id)
      }))
    }));
  };

  const handleDragStart = (event) => {
    const { active } = event;
    setActiveId(active.id);
    setActiveType(active.data.current?.type || 'task');
  };

  const findTargetColumn = (overId, columns) => {
    if (overId.toString().startsWith('column-')) {
      const targetColumnId = parseInt(overId.toString().replace('column-', ''));
      return columns.find(c => c.id === targetColumnId);
    }
    return columns.find(c => c.tasks.some(t => t.id === overId));
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeData = active.data.current;
    if (activeData?.type !== 'task') return;

    const sourceColumn = currentBoard.columns.find(c =>
      c.tasks.some(t => t.id === active.id)
    );
    if (!sourceColumn) return;

    const targetColumn = findTargetColumn(over.id, currentBoard.columns);
    if (!targetColumn) return;

    if (sourceColumn.id === targetColumn.id) return;

    const sourceTask = sourceColumn.tasks.find(t => t.id === active.id);
    if (!sourceTask) return;

    let targetTasks = [...targetColumn.tasks];
    const overTaskIndex = targetTasks.findIndex(t => t.id === over.id);
    
    if (overTaskIndex !== -1) {
      targetTasks.splice(overTaskIndex, 0, sourceTask);
    } else {
      targetTasks = [...targetTasks, sourceTask];
    }

    const filteredSourceTasks = sourceColumn.tasks.filter(t => t.id !== active.id);

    setCurrentBoard(prev => ({
      ...prev,
      columns: prev.columns.map(c => {
        if (c.id === sourceColumn.id) {
          return { ...c, tasks: filteredSourceTasks };
        }
        if (c.id === targetColumn.id) {
          return { ...c, tasks: targetTasks };
        }
        return c;
      })
    }));
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    setActiveId(null);
    setActiveType(null);

    if (!over) return;

    const activeData = active.data.current;

    if (activeData?.type === 'column') {
      if (active.id !== over.id) {
        const oldIndex = currentBoard.columns.findIndex(c => c.id === active.id);
        const newIndex = currentBoard.columns.findIndex(c => c.id === over.id);
        const newColumns = arrayMove(currentBoard.columns, oldIndex, newIndex);
        handleReorderColumns(newColumns);
      }
    } else {
      const sourceColumn = currentBoard.columns.find(c =>
        c.tasks.some(t => t.id === active.id)
      );
      
      if (!sourceColumn) return;

      let targetColumnId = over.id;
      if (over.id.toString().startsWith('column-')) {
        targetColumnId = parseInt(over.id.toString().replace('column-', ''));
      }

      let targetColumn = currentBoard.columns.find(c => c.id === targetColumnId);
      if (!targetColumn) {
        targetColumn = currentBoard.columns.find(c => c.tasks.some(t => t.id === over.id));
        targetColumnId = targetColumn?.id;
      }

      if (!targetColumn) return;

      const sourceTask = sourceColumn.tasks.find(t => t.id === active.id);
      if (!sourceTask) return;

      if (sourceColumn.id === targetColumn.id) {
        const oldIndex = targetColumn.tasks.findIndex(t => t.id === active.id);
        const newIndex = over.id.toString().startsWith('column-')
          ? targetColumn.tasks.length
          : targetColumn.tasks.findIndex(t => t.id === over.id);

        if (newIndex !== -1 && newIndex !== oldIndex) {
          const newTasks = arrayMove(targetColumn.tasks, oldIndex, newIndex);
          setCurrentBoard(prev => ({
            ...prev,
            columns: prev.columns.map(c =>
              c.id === sourceColumn.id ? { ...c, tasks: newTasks } : c
            )
          }));
        }
      }

      await api.moveTask(active.id, {
        column_id: targetColumnId,
        position: targetColumn.tasks.findIndex(t => t.id === active.id)
      });
    }
  };

  const openTaskModal = (task = null, columnId = null) => {
    setEditingTask(task ? { ...task } : { columnId, priority: 'medium' });
    setShowTaskModal(true);
  };

  const closeTaskModal = () => {
    setEditingTask(null);
    setShowTaskModal(false);
  };

  const getActiveItem = () => {
    if (!activeId || !currentBoard) return null;

    if (activeType === 'column') {
      return currentBoard.columns.find(c => c.id === activeId);
    }

    for (const column of currentBoard.columns) {
      const task = column.tasks.find(t => t.id === activeId);
      if (task) return task;
    }
    return null;
  };

  return (
    <div className="app">
      <button className="menu-toggle" onClick={() => document.querySelector('.sidebar').classList.toggle('open')}>
        ☰
      </button>
      <BoardList
        boards={boards}
        currentBoard={currentBoard}
        onSelectBoard={loadBoard}
        onCreateBoard={handleCreateBoard}
        onDeleteBoard={handleDeleteBoard}
        onUpdateBoard={handleUpdateBoard}
      />
      <main className="main-content">
        {currentBoard ? (
          <DndContext
            sensors={sensors}
            collisionDetection={rectIntersection}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
          >
            <KanbanBoard
              board={currentBoard}
              activeId={activeId}
              onCreateColumn={handleCreateColumn}
              onUpdateColumn={handleUpdateColumn}
              onDeleteColumn={handleDeleteColumn}
              onCreateTask={handleCreateTask}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
              onEditTask={openTaskModal}
            />
            <DragOverlay>
              {activeId && activeType === 'column' && (
                <div className="column" style={{ opacity: 0.8 }}>
                  <div className="column-header">
                    <span className="column-name">{getActiveItem()?.name}</span>
                  </div>
                </div>
              )}
              {activeId && activeType === 'task' && (
                <div className="task-card" style={{ opacity: 0.8, transform: 'rotate(3deg)' }}>
                  <div className="task-card-header">
                    <span className="task-title">{getActiveItem()?.title}</span>
                  </div>
                </div>
              )}
            </DragOverlay>
          </DndContext>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <h2>No Board Selected</h2>
            <p>Create a new board to get started</p>
          </div>
        )}
      </main>
      {showTaskModal && (
        <TaskModal
          task={editingTask}
          onSave={handleUpdateTask}
          onClose={closeTaskModal}
        />
      )}
    </div>
  );
}

export default App;
