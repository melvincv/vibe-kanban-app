from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from database import engine, get_db, Base
from models import Board as BoardModel, BoardColumn as ColumnModel, Task as TaskModel
from schemas import (
    BoardCreate, BoardUpdate, BoardResponse, BoardFullResponse,
    ColumnCreate, ColumnUpdate, ColumnResponse, ColumnWithTasksResponse,
    TaskCreate, TaskUpdate, TaskResponse, TaskMove, ColumnReorder
)

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Kanban Board API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Board endpoints
@app.get("/api/boards", response_model=List[BoardResponse])
def get_boards(db: Session = Depends(get_db)):
    boards = db.query(BoardModel).order_by(BoardModel.created_at.desc()).all()
    return boards


@app.post("/api/boards", response_model=BoardResponse)
def create_board(board: BoardCreate, db: Session = Depends(get_db)):
    db_board = BoardModel(name=board.name)
    db.add(db_board)
    db.commit()
    db.refresh(db_board)
    return db_board


@app.get("/api/boards/{board_id}", response_model=BoardFullResponse)
def get_board(board_id: int, db: Session = Depends(get_db)):
    board = db.query(BoardModel).filter(BoardModel.id == board_id).first()
    if not board:
        raise HTTPException(status_code=404, detail="Board not found")
    return board


@app.put("/api/boards/{board_id}", response_model=BoardResponse)
def update_board(board_id: int, board: BoardUpdate, db: Session = Depends(get_db)):
    db_board = db.query(BoardModel).filter(BoardModel.id == board_id).first()
    if not db_board:
        raise HTTPException(status_code=404, detail="Board not found")
    db_board.name = board.name
    db.commit()
    db.refresh(db_board)
    return db_board


@app.delete("/api/boards/{board_id}")
def delete_board(board_id: int, db: Session = Depends(get_db)):
    db_board = db.query(BoardModel).filter(BoardModel.id == board_id).first()
    if not db_board:
        raise HTTPException(status_code=404, detail="Board not found")
    db.delete(db_board)
    db.commit()
    return {"message": "Board deleted"}


# Column endpoints
@app.post("/api/boards/{board_id}/columns", response_model=ColumnResponse)
def create_column(board_id: int, column: ColumnCreate, db: Session = Depends(get_db)):
    board = db.query(BoardModel).filter(BoardModel.id == board_id).first()
    if not board:
        raise HTTPException(status_code=404, detail="Board not found")

    max_pos = db.query(ColumnModel).filter(ColumnModel.board_id == board_id).count()
    db_column = ColumnModel(name=column.name, board_id=board_id, position=max_pos)
    db.add(db_column)
    db.commit()
    db.refresh(db_column)
    return db_column


@app.put("/api/columns/{column_id}", response_model=ColumnResponse)
def update_column(column_id: int, column: ColumnUpdate, db: Session = Depends(get_db)):
    db_column = db.query(ColumnModel).filter(ColumnModel.id == column_id).first()
    if not db_column:
        raise HTTPException(status_code=404, detail="Column not found")
    db_column.name = column.name
    db.commit()
    db.refresh(db_column)
    return db_column


@app.delete("/api/columns/{column_id}")
def delete_column(column_id: int, db: Session = Depends(get_db)):
    db_column = db.query(ColumnModel).filter(ColumnModel.id == column_id).first()
    if not db_column:
        raise HTTPException(status_code=404, detail="Column not found")
    db.delete(db_column)
    db.commit()
    return {"message": "Column deleted"}


@app.patch("/api/columns/reorder")
def reorder_columns(reorder: List[ColumnReorder], db: Session = Depends(get_db)):
    for item in reorder:
        db_column = db.query(ColumnModel).filter(ColumnModel.id == item.column_id).first()
        if db_column:
            db_column.position = item.position
    db.commit()
    return {"message": "Columns reordered"}


# Task endpoints
@app.post("/api/columns/{column_id}/tasks", response_model=TaskResponse)
def create_task(column_id: int, task: TaskCreate, db: Session = Depends(get_db)):
    column = db.query(ColumnModel).filter(ColumnModel.id == column_id).first()
    if not column:
        raise HTTPException(status_code=404, detail="Column not found")

    max_pos = db.query(TaskModel).filter(TaskModel.column_id == column_id).count()
    db_task = TaskModel(
        title=task.title,
        description=task.description,
        priority=task.priority,
        column_id=column_id,
        position=max_pos
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task


@app.put("/api/tasks/{task_id}", response_model=TaskResponse)
def update_task(task_id: int, task: TaskUpdate, db: Session = Depends(get_db)):
    db_task = db.query(TaskModel).filter(TaskModel.id == task_id).first()
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    if task.title is not None:
        db_task.title = task.title
    if task.description is not None:
        db_task.description = task.description
    if task.priority is not None:
        db_task.priority = task.priority
    db.commit()
    db.refresh(db_task)
    return db_task


@app.delete("/api/tasks/{task_id}")
def delete_task(task_id: int, db: Session = Depends(get_db)):
    db_task = db.query(TaskModel).filter(TaskModel.id == task_id).first()
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    db.delete(db_task)
    db.commit()
    return {"message": "Task deleted"}


@app.patch("/api/tasks/{task_id}/move", response_model=TaskResponse)
def move_task(task_id: int, move: TaskMove, db: Session = Depends(get_db)):
    db_task = db.query(TaskModel).filter(TaskModel.id == task_id).first()
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")

    # Update positions of other tasks in target column
    db.query(TaskModel).filter(
        TaskModel.column_id == move.column_id,
        TaskModel.position >= move.position,
        TaskModel.id != task_id
    ).update({TaskModel.position: TaskModel.position + 1})

    db_task.column_id = move.column_id
    db_task.position = move.position
    db.commit()
    db.refresh(db_task)
    return db_task


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
