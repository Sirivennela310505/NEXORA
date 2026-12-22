import json
from typing import Optional

from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import models
from app.database.database import get_db
from app.dependencies import get_current_user

router = APIRouter()


class ResourceOut(BaseModel):
    id: int
    slug: str
    title: str
    provider: str
    student_class: str
    domain: str
    subject: Optional[str] = None
    resource_type: str
    difficulty: str
    duration: Optional[str] = None
    url: str
    summary: Optional[str] = None
    tags: list[str] = []
    is_featured: bool = False


@router.get("/resources", response_model=list[ResourceOut])
def list_resources(
    student_class: Optional[str] = Query(default=None),
    domain: Optional[str] = Query(default=None),
    search: Optional[str] = Query(default=None),
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    target_class = student_class or current_user.student_class
    query = db.query(models.LearningResourceItem)
    if target_class and target_class != "all":
        query = query.filter(models.LearningResourceItem.student_class == target_class)
    if domain and domain != "all":
        query = query.filter(models.LearningResourceItem.domain == domain)

    items = query.all()
    if search:
        s = search.lower().strip()
        items = [
            i for i in items
            if s in i.title.lower() or s in (i.summary or "").lower() or s in (i.subject or "").lower() or s in i.provider.lower()
        ]

    return [
        ResourceOut(
            id=i.id,
            slug=i.slug,
            title=i.title,
            provider=i.provider,
            student_class=i.student_class,
            domain=i.domain,
            subject=i.subject,
            resource_type=i.resource_type,
            difficulty=i.difficulty,
            duration=i.duration,
            url=i.url,
            summary=i.summary,
            tags=json.loads(i.tags_json or "[]"),
            is_featured=bool(i.is_featured),
        )
        for i in items
    ]


@router.get("/stats")
def dataset_stats(db: Session = Depends(get_db)):
    return {
        "skills": db.query(models.Skill).count(),
        "resources": db.query(models.LearningResourceItem).count(),
        "opportunities": db.query(models.Opportunity).count(),
        "questions": db.query(models.AssessmentQuestion).count(),
        "users": db.query(models.User).count(),
    }
