from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database import models
from app.database.database import get_db
from app.dependencies import get_current_user
from app.schemas.opportunity import OpportunityResponse
from app.services.opportunity_service import get_all_opportunities, save_user_opportunity

router = APIRouter()


@router.get("/", response_model=list[OpportunityResponse])
def list_opportunities(
    domain: Optional[str] = Query(default=None),
    show_all: bool = Query(default=False),
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if show_all:
        return get_all_opportunities(db)
    target_domain = domain or current_user.btech_domain
    return get_all_opportunities(db, student_class=current_user.student_class, domain=target_domain if current_user.student_class == "btech" else None)


@router.post("/{opportunity_id}/save", response_model=OpportunityResponse)
def save_opportunity(
    opportunity_id: int,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    saved = save_user_opportunity(db, current_user.id, opportunity_id)
    if not saved:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Opportunity not found")
    return saved
