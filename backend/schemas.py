from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from enum import Enum


class Priority(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"


# Board schemas
class BoardCreate(BaseModel):
    name: str


class BoardUpdate(BaseModel):
    name: str


class BoardResponse(BaseModel):
    id: int
    name: str
    created_at: datetime

    class Config:
        from_attributes = True


# Column schemas
class ColumnCreate(BaseModel):
    name: str


class ColumnUpdate(BaseModel):
    name: str


class ColumnResponse(BaseModel):
    id: int
    board_id: int
    name: str
    position: int

    class Config:
        from_attributes = True


class ColumnWithTasksResponse(ColumnResponse):
    tasks: List["TaskResponse"] = []


# Task schemas
class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    priority: Priority = Priority.medium


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    priority: Optional[Priority] = None


class TaskMove(BaseModel):
    column_id: int
    position: int


class TaskResponse(BaseModel):
    id: int
    column_id: int
    title: str
    description: Optional[str]
    priority: Priority
    position: int

    class Config:
        from_attributes = True


# Full board response
class BoardFullResponse(BoardResponse):
    columns: List[ColumnWithTasksResponse] = []


# Reorder schemas
class ColumnReorder(BaseModel):
    column_id: int
    position: int
