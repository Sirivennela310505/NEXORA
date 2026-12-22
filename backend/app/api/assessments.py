from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database import models
from app.database.database import get_db
from app.dependencies import get_current_user
from app.schemas import assessment as assessment_schema
from app.services import assessment_service

router = APIRouter()


@router.post("/start", response_model=assessment_schema.AssessmentStartResponse)
def start_assessment(
    domain: Optional[str] = Query(default=None),
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    assessment, questions = assessment_service.create_assessment(db, current_user.id, override_domain=domain)
    public_questions = [
        assessment_schema.AssessmentQuestionSchema(
            id=q.id,
            subject=q.subject,
            difficulty=q.difficulty,
            content=q.content,
            options=assessment_service.parse_options(q.options),
        )
        for q in questions
    ]
    return assessment_schema.AssessmentStartResponse(
        assessment_id=assessment.id,
        title=assessment.title,
        track_key=assessment.track_key,
        questions=public_questions,
    )


@router.post("/{assessment_id}/submit", response_model=assessment_schema.AssessmentResultResponse)
def submit_assessment(
    assessment_id: int,
    payload: assessment_schema.AssessmentSubmitRequest,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    try:
        result = assessment_service.evaluate_assessment(db, current_user.id, assessment_id, payload.answers)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(exc))
    return assessment_schema.AssessmentResultResponse(
        assessment_id=assessment_id,
        score=result["score"],
        total=result["total"],
        percentage=result["percentage"],
        passed=result["passed"],
        feedback=result["feedback"],
        review=result["review"],
    )


@router.get("/history", response_model=list[assessment_schema.AssessmentSchema])
def list_assessment_history(
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return (
        db.query(models.Assessment)
        .filter(models.Assessment.user_id == current_user.id)
        .order_by(models.Assessment.created_at.desc())
        .limit(30)
        .all()
    )


@router.get("/{assessment_id}", response_model=assessment_schema.AssessmentSchema)
def get_assessment(
    assessment_id: int,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    assessment = assessment_service.get_assessment(db, current_user.id, assessment_id)
    if not assessment:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Assessment not found")
    return assessment
