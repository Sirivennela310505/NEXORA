from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import models
from app.database.database import get_db
from app.dependencies import get_current_user
from app.schemas import roadmap as roadmap_schema
from app.services import roadmap_service

router = APIRouter()


class TopicStatusUpdate(BaseModel):
    status: str


@router.get("/", response_model=roadmap_schema.RoadmapSchema)
def read_my_roadmap(
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    roadmap = roadmap_service.get_user_roadmap(db, current_user.id)
    return roadmap_schema.RoadmapSchema.model_validate(roadmap)


@router.post("/generate", response_model=roadmap_schema.RoadmapGenerateResponse)
def generate_roadmap(
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    roadmap = roadmap_service.generate_roadmap(db, current_user.id)
    if not roadmap:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Unable to generate roadmap")
    return roadmap_schema.RoadmapGenerateResponse(roadmap=roadmap_schema.RoadmapSchema.model_validate(roadmap))


@router.patch("/topics/{topic_id}")
def update_topic_status(
    topic_id: int,
    body: TopicStatusUpdate,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    allowed = {"Locked", "Upcoming", "In Progress", "Completed"}
    if body.status not in allowed:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid topic status")

    topic = (
        db.query(models.RoadmapTopic)
        .join(models.RoadmapStage, models.RoadmapTopic.stage_id == models.RoadmapStage.id)
        .join(models.Roadmap, models.RoadmapStage.roadmap_id == models.Roadmap.id)
        .filter(models.RoadmapTopic.id == topic_id, models.Roadmap.user_id == current_user.id)
        .first()
    )
    if not topic:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found")

    topic.status = body.status
    roadmap = topic.stage.roadmap
    all_topics = [t for s in roadmap.stages for t in s.topics]
    completed = sum(1 for t in all_topics if t.status == "Completed")
    roadmap.progress = round((completed / len(all_topics)) * 100) if all_topics else 0
    db.commit()
    return {"topic_id": topic.id, "status": topic.status, "roadmap_progress": roadmap.progress}


@router.get("/{roadmap_id}", response_model=roadmap_schema.RoadmapSchema)
def get_roadmap(
    roadmap_id: int,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    roadmap = roadmap_service.get_roadmap(db, current_user.id, roadmap_id)
    if not roadmap:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Roadmap not found")
    return roadmap_schema.RoadmapSchema.model_validate(roadmap)
