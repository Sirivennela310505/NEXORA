from sqlalchemy.orm import Session
from app.database import models
from app.schemas import onboarding as onboarding_schema


def create_onboarding(db: Session, user_id: int, data: onboarding_schema.OnboardingRequest):
    onboarding = models.OnboardingProfile(
        user_id=user_id,
        goal=data.goal,
        education_stage=data.education_stage,
        current_skill_level=data.current_skill_level,
        known_technologies=data.known_technologies,
        experience_level=data.experience_level,
        study_time_per_week=data.study_time_per_week,
        target_timeline_months=data.target_timeline_months,
        learning_style=data.learning_style,
        other_answers=data.other_answers,
    )
    db.add(onboarding)
    db.commit()
    db.refresh(onboarding)
    return onboarding


def upsert_onboarding(db: Session, user_id: int, data: onboarding_schema.OnboardingRequest):
    existing = get_onboarding(db, user_id)
    if existing:
        existing.goal = data.goal or existing.goal
        if data.education_stage is not None:
            existing.education_stage = data.education_stage
        if data.current_skill_level is not None:
            existing.current_skill_level = data.current_skill_level
        if data.known_technologies is not None:
            existing.known_technologies = data.known_technologies
        if data.experience_level is not None:
            existing.experience_level = data.experience_level
        if data.study_time_per_week is not None:
            existing.study_time_per_week = data.study_time_per_week
        if data.target_timeline_months is not None:
            existing.target_timeline_months = data.target_timeline_months
        if data.learning_style is not None:
            existing.learning_style = data.learning_style
        if data.other_answers is not None:
            existing.other_answers = data.other_answers
        onboarding = existing
    else:
        onboarding = models.OnboardingProfile(
            user_id=user_id,
            goal=data.goal,
            education_stage=data.education_stage,
            current_skill_level=data.current_skill_level,
            known_technologies=data.known_technologies,
            experience_level=data.experience_level,
            study_time_per_week=data.study_time_per_week,
            target_timeline_months=data.target_timeline_months,
            learning_style=data.learning_style,
            other_answers=data.other_answers,
        )
        db.add(onboarding)

    # Keep UserProfile summary fields aligned
    profile = (
        db.query(models.UserProfile)
        .filter(models.UserProfile.user_id == user_id)
        .first()
    )
    if profile:
        if data.goal:
            profile.goal = data.goal
        if data.current_skill_level:
            profile.current_skill_level = data.current_skill_level
        if data.known_technologies is not None:
            profile.known_technologies = data.known_technologies
        if data.study_time_per_week is not None:
            profile.study_time_per_week = data.study_time_per_week
        if data.learning_style:
            profile.learning_style = data.learning_style

    db.commit()
    db.refresh(onboarding)
    return onboarding


def get_onboarding(db: Session, user_id: int):
    return (
        db.query(models.OnboardingProfile)
        .filter(models.OnboardingProfile.user_id == user_id)
        .first()
    )
