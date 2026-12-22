from datetime import datetime
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.database import models
from app.database.database import get_db
from app.dependencies import get_current_user

router = APIRouter()


class TaskCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    category: str = Field(default="custom", max_length=40)
    duration_minutes: int = Field(default=30, ge=5, le=480)


class TaskUpdate(BaseModel):
    completed: Optional[bool] = None
    title: Optional[str] = Field(default=None, min_length=1, max_length=255)


class TaskOut(BaseModel):
    id: int
    title: str
    category: str
    duration_minutes: int
    completed: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class NoteCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    subject: str = Field(default="General", max_length=100)
    content: str = Field(..., min_length=1, max_length=10000)


class NoteOut(BaseModel):
    id: int
    title: str
    subject: str
    content: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


@router.get("/tasks", response_model=list[TaskOut])
def get_tasks(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    return (
        db.query(models.StudyTask)
        .filter(models.StudyTask.user_id == current_user.id)
        .order_by(models.StudyTask.created_at.asc())
        .all()
    )


@router.post("/tasks", response_model=TaskOut, status_code=status.HTTP_201_CREATED)
def create_task(body: TaskCreate, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    task = models.StudyTask(
        user_id=current_user.id,
        title=body.title.strip(),
        category=body.category,
        duration_minutes=body.duration_minutes,
        completed=False,
    )
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


@router.patch("/tasks/{task_id}", response_model=TaskOut)
def update_task(
    task_id: int,
    body: TaskUpdate,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    task = db.query(models.StudyTask).filter(models.StudyTask.id == task_id, models.StudyTask.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    if body.completed is not None:
        task.completed = body.completed
    if body.title is not None:
        task.title = body.title.strip()
    db.commit()
    db.refresh(task)
    return task


@router.delete("/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id: int, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    task = db.query(models.StudyTask).filter(models.StudyTask.id == task_id, models.StudyTask.user_id == current_user.id).first()
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    db.delete(task)
    db.commit()
    return None


@router.get("/notes", response_model=list[NoteOut])
def get_notes(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    return (
        db.query(models.StudyNote)
        .filter(models.StudyNote.user_id == current_user.id)
        .order_by(models.StudyNote.updated_at.desc())
        .all()
    )


@router.post("/notes", response_model=NoteOut, status_code=status.HTTP_201_CREATED)
def create_note(body: NoteCreate, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    note = models.StudyNote(
        user_id=current_user.id,
        title=body.title.strip(),
        subject=body.subject.strip() or "General",
        content=body.content.strip(),
    )
    db.add(note)
    db.commit()
    db.refresh(note)
    return note


@router.delete("/notes/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_note(note_id: int, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    note = db.query(models.StudyNote).filter(models.StudyNote.id == note_id, models.StudyNote.user_id == current_user.id).first()
    if not note:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Note not found")
    db.delete(note)
    db.commit()
    return None
