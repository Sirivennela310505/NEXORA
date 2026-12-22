from sqlalchemy.orm import Session

from app.database.models import (
    Assessment,
    LearningProgress,
    LearningResourceItem,
    Opportunity,
    Roadmap,
    RoadmapStage,
    RoadmapTopic,
    Skill,
    StudyNote,
    StudyTask,
    User,
)
from app.schemas.dashboard import DashboardResponse
from app.services.auth_service import resolve_track_key


async def get_dashboard_summary(db: Session, user_id: int) -> DashboardResponse:
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise ValueError("User not found")

    track_key = resolve_track_key(
        user.student_class,
        exam_track=user.exam_track,
        btech_domain=user.btech_domain,
        board_or_stream=user.board_or_stream,
    )

    # Proper join: RoadmapTopic -> RoadmapStage -> Roadmap
    topics_query = (
        db.query(RoadmapTopic)
        .join(RoadmapStage, RoadmapTopic.stage_id == RoadmapStage.id)
        .join(Roadmap, RoadmapStage.roadmap_id == Roadmap.id)
        .filter(Roadmap.user_id == user_id)
    )
    total_items = topics_query.count()
    completed_topics = topics_query.filter(RoadmapTopic.status == "Completed").count()
    completed_progress = (
        db.query(LearningProgress)
        .join(RoadmapTopic, LearningProgress.topic_id == RoadmapTopic.id)
        .join(RoadmapStage, RoadmapTopic.stage_id == RoadmapStage.id)
        .join(Roadmap, RoadmapStage.roadmap_id == Roadmap.id)
        .filter(Roadmap.user_id == user_id, LearningProgress.status == "Completed")
        .count()
    )
    completed_items = max(completed_topics, completed_progress)
    upcoming_items = max(0, total_items - completed_items)

    # Task stats
    tasks_total = db.query(StudyTask).filter(StudyTask.user_id == user_id).count()
    tasks_completed = db.query(StudyTask).filter(StudyTask.user_id == user_id, StudyTask.completed.is_(True)).count()

    # Notes count
    notes_count = db.query(StudyNote).filter(StudyNote.user_id == user_id).count()

    # Assessment stats
    user_assessments = (
        db.query(Assessment)
        .filter(Assessment.user_id == user_id, Assessment.completed_at.isnot(None))
        .all()
    )
    assessments_taken = len(user_assessments)
    avg_score = None
    if assessments_taken:
        scored = [a.score for a in user_assessments if a.score is not None]
        if scored:
            avg_score = round(sum(scored) / len(scored))

    # Track-scoped resource & opportunity counts
    resources_available = (
        db.query(LearningResourceItem)
        .filter(
            LearningResourceItem.student_class == user.student_class,
            LearningResourceItem.domain == track_key,
        )
        .count()
    )
    opportunities_available = (
        db.query(Opportunity)
        .filter(Opportunity.student_class == user.student_class)
        .count()
    )

    total_skills = (
        db.query(Skill)
        .filter(Skill.track == user.student_class)
        .count()
    )
    user_skill_count = len(user.skills) if user.skills else 0
    if total_items > 0:
        skill_gap_score = max(0, round(((total_items - completed_items) / total_items) * 100))
    elif total_skills > 0:
        skill_gap_score = max(0, round(((total_skills - user_skill_count) / total_skills) * 100))
    else:
        skill_gap_score = 0

    return DashboardResponse(
        student_class=user.student_class,
        track_key=track_key,
        roll_number=user.roll_number,
        total_items=total_items,
        completed_items=completed_items,
        upcoming_items=upcoming_items,
        tasks_total=tasks_total,
        tasks_completed=tasks_completed,
        assessments_taken=assessments_taken,
        average_score=avg_score,
        notes_count=notes_count,
        resources_available=resources_available,
        opportunities_available=opportunities_available,
        skill_gap_score=skill_gap_score,
        last_login=user.last_login_at or user.updated_at,
    )
