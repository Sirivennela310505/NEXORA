from typing import Optional
from sqlalchemy.orm import Session

from app.database import models
from app.schemas.profile import ProfileUpdateRequest


def get_profile(db: Session, user_id: int) -> Optional[models.UserProfile]:
    return db.query(models.UserProfile).filter(models.UserProfile.user_id == user_id).first()


def create_profile(db: Session, user_id: int, full_name: str) -> models.UserProfile:
    user = db.query(models.User).filter(models.User.id == user_id).first()
    profile = models.UserProfile(
        user_id=user_id,
        full_name=full_name,
        email=user.email if user else None,
        student_class=user.student_class if user else "btech",
        board_or_stream=user.board_or_stream if user else None,
        exam_track=user.exam_track if user else None,
        btech_domain=user.btech_domain if user else None,
        year_or_grade=user.year_or_grade if user else None,
        institution=user.institution if user else None,
    )
    db.add(profile)
    db.commit()
    db.refresh(profile)
    return profile


def update_profile(db: Session, user_id: int, data: ProfileUpdateRequest) -> models.UserProfile:
    profile = get_profile(db, user_id)
    if not profile:
        raise ValueError("Profile not found")

    user = db.query(models.User).filter(models.User.id == user_id).first()
    payload = data.model_dump(exclude_unset=True)
    for field, value in payload.items():
        if hasattr(profile, field):
            setattr(profile, field, value)
        if user and field in ("full_name", "board_or_stream", "exam_track", "btech_domain", "year_or_grade", "institution"):
            setattr(user, field, value)

    db.commit()
    db.refresh(profile)
    return profile
